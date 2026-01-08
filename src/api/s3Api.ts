import axios, { AxiosResponse } from "axios";

import { InitialFileRequest } from "../Page/StorePage/AddProductPage";
import { mimeTypeMap } from "../Components/types";


const urlMy = "http://localhost:5298";
const multiPartapi=axios.create({ baseURL: urlMy,});

export type InitiateUploadResponse= {
            uploadId : string;
            objectKey : string,
            bucketName : string
}

//инициализация 
export const initialUploadApi = async (initialRequest: InitialFileRequest): Promise<InitiateUploadResponse> => {
  console.log(initialRequest);  
  const res = await multiPartapi.post<InitiateUploadResponse>("initiate-upload", initialRequest, {
    headers: {
      "Content-Type": "application/json"
    }
  })
  return res.data
}

//Отправка для получения presigned
export const presignedPutApi = async (striGetUploadPartng:
  {
    uploadId: string,
    objectKey: string,
    partNumber: number,
    bucketName:string
    ContentType: string
  }): Promise<{ preSignedUrl: string }> => { 
  
  const res = await multiPartapi.post<{ preSignedUrl: string }>("get-upload-part-url", striGetUploadPartng) 
  
  return res.data
}


//отправка в минио
export const uploadFilePartApi = async (preSignedUrl: {
  presignedUrl: string,
  filePart: Blob,
  bucketName: string,
  type: string
})
  : Promise<
    {
      partNumber: number;
      eTag: string;
    }> => {

  let content;   
  if (mimeTypeMap.hasOwnProperty(preSignedUrl.type.toLowerCase())) {
     
    content = mimeTypeMap[preSignedUrl.type.toLowerCase()]
   
    console.log(content);    
  }
  console.log(content);
  console.log(preSignedUrl.presignedUrl);
  console.log(preSignedUrl.filePart);
  
console.log(preSignedUrl.presignedUrl);
  const res = await fetch(preSignedUrl.presignedUrl, {
    method: "PUT",
    body: preSignedUrl.filePart,
    headers: {
      "Content-Type": `${content}`
    }
  })
  console.log(res);

  const eTagRaw = res.headers.get('etag') || res.headers.get('ETag')
  console.log(eTagRaw);
  
  const eTag = eTagRaw.replace(/"/g, '');
  console.log(eTag);
  
  return { partNumber: -1, eTag }
}

//  return Results.Ok(new
//         {
//             Location=res.Location,
//             Key=res.Key,
//             FileId=fileId,
//             Bucket=request.BucketName
//         });

        
export const completUploadApi = async (completeUpload: {
  uploadId: string;
  objectKey: string;
  partEtags: {
    partNumber: number
    eTag: string
  }[],
  bucketName: string;
}): Promise<{
  key: string;
  fileId: string;
  }> => {
  
  const res = await multiPartapi.post<{key: string;fileId: string; bucket:string
  }>("complete-upload", completeUpload)
  console.log(res);
  
  return res.data
}


        
export const getPresignedUrlApi = async (getPresigned:
  {
    objectKey: string; 
    bucketName: string;
}): Promise<string> => { 
  
  const res = await multiPartapi.post<string>("getpresigneturl", getPresigned)
 // console.log(res);
  
  return res.data
}
