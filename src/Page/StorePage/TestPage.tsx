import { Fragment, useRef, useState } from "react";
import { completUploadApi, getPresignedUrlApi, initialUploadApi, presignedPutApi, uploadFilePartApi } from "../../api/s3Api";

import ReactPlayer from 'react-player'

const sizeFileMb=(600*1024*1024);

export const TestPage = () => {
  const [file, fileSet] = useState<File | null>(null)
  const [ video, setVideo ] = useState<string>("");
//console.log(video);
  const enterFile = (file: File) => {
    console.log(file);
    if (file) fileSet(file)
  }
  
  const sendFileToMinio = async () => {
    if (file) {
      let initiateUploadResponse = await initialUploadApi(file.name);
      console.log(initiateUploadResponse);
      
      const parts = Math.ceil(file.size / sizeFileMb)           
      const uploadParts: {
        partNumber: number
        eTag: string
      }[] = []
      
      for (let i = 0; i < parts; i++) {
        const start = i * sizeFileMb;
        const end = start + sizeFileMb
        const filePart = file.slice(start, end) 
        
        const presignedUrl = await presignedPutApi(
          {uploadId: initiateUploadResponse.uploadId,
          objectKey: initiateUploadResponse.objectKey,
          partNumber: i + 1,
          ContentType:file.type})
      //  console.log(presignedUrl);
        
       //  console.log(filePart);

        const uploadPart = await uploadFilePartApi({
          presignedUrl: presignedUrl.preSignedUrl,
          filePart:filePart
        }) 
        
        
        uploadPart.partNumber = i + 1;
     //   console.log(uploadPart);
        uploadParts.push(uploadPart)
      }     

 const sortedUploadParts = uploadParts.sort((a, b) => {
      
        return (a.partNumber || 0) - (b.partNumber || 0); 
      });
      const otvet=await completUploadApi({
          uploadId: initiateUploadResponse.uploadId,
          objectKey: initiateUploadResponse.objectKey,
          partEtags:sortedUploadParts 
      });

      console.log(otvet); 
      
      const getPresignedUrl = await getPresignedUrlApi({       
        objectKey: initiateUploadResponse.objectKey,
      })
      console.log(getPresignedUrl);
      
      setVideo(getPresignedUrl)    
      console.log(video);
    }
  }

  return (
    <div>
      <div>    <input type='file' className=" bg-amber-100 mr-3" onChange={(e) => enterFile(e.target.files[0])} />
      <button className=" bg-blue-500 rounded-2xl text-amber-100 p-1"
          onClick={sendFileToMinio}>SendFile</button>
      </div>
     
        {video && (
        <ReactPlayer 
            light // Если вы хотите превью-картинку
            width="100%" // Сделать его шире, 100px кажется слишком маленьким
            height="240px" 
            src={video} 
        />
    )}
      
     
    </div>)
}


