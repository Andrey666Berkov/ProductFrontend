import React, { useState, ChangeEvent, useRef } from 'react';
import axios, { AxiosResponse } from 'axios'; // Предполагается, что axios используется для всех вызовов API
import { Envelope } from '../../Components/types';

// --- Предполагаемые интерфейсы из s3Api.ts ---
interface InitiateUploadResponse {
  uploadId: string;
  objectKey: string;
  bucketName: string;
}

interface UploadPart {
  partNumber: number;
  eTag: string;
}

interface CompleteUploadRequest {
  uploadId: string;
  objectKey: string;
  parts: UploadPart[];
}

// --- Предполагаемые URL-адреса API ---
const API_BASE_URL = 'http://localhost:5094/api/products'; // Ваш URL бэкенда

// --- Функция для инициализации загрузки ---
const initiateS3Upload = async (fileName: string): Promise<InitiateUploadResponse> => {
  const response = await axios.post<Envelope<InitiateUploadResponse>>(`${API_BASE_URL}/initiate-upload`, { fileName });
  // Предполагаем, что ответ сервера приходит без вложенного 'result'
  return  response.data.result;
};

// --- Функция для получения URL для загрузки части ---
interface GetUploadPartUrlRequest {
  uploadId: string;
  objectKey: string;
  partNumber: number;
  // ContentType?: string; // Опционально, если сервер его требует
}

interface GetUploadPartUrlResponse {
  preSignedUrl: string;
}

const getUploadPartUrl = async (request: GetUploadPartUrlRequest): Promise<GetUploadPartUrlResponse> => {
  const response = await axios.post<Envelope<GetUploadPartUrlResponse>>(`${API_BASE_URL}/get-upload-part-url`, request);
  return response.data.result;
};

// --- Функция для загрузки части файла ---
export const uploadFilePart = async (signedUrl: string, partNumber: number, filePart: Blob): Promise<Envelope<UploadPart>> => {
  const response = await axios.put<Envelope<UploadPart>>(signedUrl, filePart, {
    headers: {
      'Content-Type': filePart.type, // Важно указывать Content-Type
    },
    
  });
  const eTag = response.data.result.headers['etag'] || response.data.result.headers['ETag'];
  if (!eTag) {
    throw new Error(`ETag not found in response headers for part ${partNumber}.`);
  }
  console.log(`Part ${partNumber} uploaded. ETag: ${eTag}`);
  const cleanedETag = eTag.replace(/"/g, ''); // Удаляем кавычки

  return {
    partNumber: partNumber,
    eTag: cleanedETag
  };
}

// --- Функция для завершения загрузки ---
const completeS3Upload = async (request: CompleteUploadRequest): Promise<any> => {
  const response = await axios.post(`${API_BASE_URL}/complete-upload`, request);
  return response.data;
};

// --- Константы ---
const S3_UPLOAD_PART_SIZE = 100 * 1024 * 1024; // 5MB

// --- Компонент React ---
export const TestPage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [message, setMessage] = useState<string>('');

  const uploadIdRef = useRef<string | null>(null);
  const objectKeyRef = useRef<string | null>(null);
  const partsRef = useRef<UploadPart[]>([]); // Ссылка на массив загруженных частей

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
      setMessage('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('Please select a file first.');
      return;
    }

    setUploading(true);
    setMessage('Initiating upload...');
    setUploadProgress(0);

    try {
      // 1. Инициализация Multi-part Upload на сервере
      const initResponse = await initiateS3Upload(selectedFile.name);
      console.log(initResponse);      
      console.log("Initiate response:", initResponse);

      uploadIdRef.current = initResponse.uploadId; // Используем напрямую
      objectKeyRef.current = initResponse.objectKey; // Используем напрямую
      partsRef.current = []; // Сброс массива частей

      setMessage('Upload initiated. Uploading parts...');

      const totalParts = Math.ceil(selectedFile.size / S3_UPLOAD_PART_SIZE);
      let uploadedBytes = 0;
      const uploadPromises: Promise<UploadPart>[] = []; // Для параллельной загрузки

      // 2. Загрузка частей файла
      for (let partNumber = 1; partNumber <= totalParts; partNumber++) {
        const start = (partNumber - 1) * S3_UPLOAD_PART_SIZE;
        const end = Math.min(start + S3_UPLOAD_PART_SIZE, selectedFile.size);
        const filePart = selectedFile.slice(start, end);

        // --- !!! ПОЛУЧЕНИЕ pre-signed URL ДЛЯ КАЖДОЙ ЧАСТИ !!! ---
        let presignedUrl: string;
        try {
          const partUrlResponse = await getUploadPartUrl({
            uploadId: initResponse.uploadId,
            objectKey: initResponse.objectKey,
            partNumber: partNumber,
            // ContentType: filePart.type // Если сервер ожидает
          });
          presignedUrl = partUrlResponse.preSignedUrl;
          console.log(`Got presigned URL for part ${partNumber}: ${presignedUrl}`);
        } catch (error: any) {
          console.error(`Error getting pre-signed URL for part ${partNumber}:`, error);
          setMessage(`Error getting pre-signed URL for part ${partNumber}: ${error.message}`);
          throw error; // Прерываем весь процесс
        }
        // --- !!! КОНЕЦ получения URL для части !!! ---

        // Загрузка части с использованием полученного URL
        uploadPromises.push(
          uploadFilePart(presignedUrl, partNumber, filePart)
            .then(uploadedPart => {
              partsRef.current.push(uploadedPart); // Сохраняем часть с реальным ETag
              uploadedBytes += filePart.size;
              setUploadProgress(Math.round((uploadedBytes / selectedFile.size) * 100));
              return uploadedPart;
            })
            .catch(error => {
              console.error(`Error uploading part ${partNumber}:`, error);
              setMessage(`Error uploading part ${partNumber}: ${error.message}`);
              throw error; // Пробрасываем ошибку, чтобы Promise.all завершился ошибкой
            })
        );
      }

      // Ожидаем завершения загрузки всех частей
      await Promise.all(uploadPromises);

      setMessage('All parts uploaded. Completing upload...');

      // 3. Завершение Multi-part Upload на сервере
      const completeRequest: CompleteUploadRequest = {
        uploadId: initResponse.uploadId,
        objectKey: initResponse.objectKey,
        // Убеждаемся, что части отсортированы по PartNumber
        parts: partsRef.current.sort((a, b) => a.partNumber - b.partNumber),
      };
      console.log("Completing upload with:", completeRequest);

      await completeS3Upload(completeRequest);

      setMessage('Upload completed successfully!');
      setUploadProgress(100);
    } catch (error: any) {
      console.error("Upload failed:", error);
      setMessage(`Upload failed: ${error.message || 'Unknown error'}`);
      setUploadProgress(0);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h1>Upload Video to S3</h1>
      <input type="file" accept="video/*" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!selectedFile || uploading}>
        {uploading ? 'Uploading...' : 'Upload Video'}
      </button>

      {uploading && (
        <div>
          <p>Progress: {uploadProgress}%</p>
          <progress value={uploadProgress} max="100"></progress>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
};

