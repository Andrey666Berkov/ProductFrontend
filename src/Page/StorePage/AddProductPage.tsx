import { useForm } from 'react-hook-form'
import { FileImage, FormProduct,    Product, } from '../../Components/types';
import { useAppDispatch } from '../../Store/Hook';
import { addProductTestApi } from '../../api/productApi';
import { completUploadApi, initialUploadApi, presignedPutApi, uploadFilePartApi } from '../../api/s3Api';
import { useState } from 'react';


export type InitialFileRequest = {
        fileName: string,
        contentType: string,
        bucket: String
};
    
const AddProductPage = () => {
 const [progress, setProgress] = useState(0);
    const dispatch = useAppDispatch();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm({ mode: 'onBlur' });
        
    const extractToS3File = async (file: File, bucket: string) => {
        //console.log(file);        
        const chunkSize = 300 * 1024 * 1024;
        const type = file.type.split('/')[0]
        //console.log(type);        

        const initialUploadRequest: InitialFileRequest = {
            fileName: file.name,
            contentType: type,
            bucket
        }
        const initialResponse = await initialUploadApi(initialUploadRequest)
        // console.log(initialResponse);        
 
        //для Video
        let pattNum = 1;
        const partEtags: {
            partNumber: number
            eTag: string
        }[] = [];

        for (let i = 0; i < file.size; i += chunkSize) {
            {
                const countProgress = Math.ceil(file.size / chunkSize) 
                const addProgress = 100 / countProgress;
                setProgress((prev) => (prev < 100 ? prev + addProgress : 100));
            }
             
            const filePart = file.slice(i, i + chunkSize)
                
            let presignedUrl = await presignedPutApi({
                uploadId: initialResponse.uploadId,
                objectKey: initialResponse.objectKey,
                partNumber: pattNum,
                bucketName: bucket,
                ContentType: type
            })
            
            const typeFile = file.type.split('/')[1]
            console.log(typeFile);
            
            const uploadFileRequest = {
                presignedUrl: presignedUrl.preSignedUrl,
                filePart,
                bucketName: bucket,
                type: typeFile
            }
            console.log(uploadFileRequest);
           
            const uploadFile = await uploadFilePartApi(uploadFileRequest)

            uploadFile.partNumber = pattNum;
                
            partEtags.push(uploadFile)

            pattNum++;
        }
        console.log(partEtags);
            
        const completeUpload = await completUploadApi({
            uploadId: initialResponse.uploadId,
            objectKey: initialResponse.objectKey,
            partEtags,
            bucketName: bucket
        })
        return completeUpload;
    }
    

    const onSubmitMy = async (data: FormProduct) => {
        const productId = crypto.randomUUID();
        let videFile;
        let avatar;
        
        const urlImagesMas = [];
        if (data.video !== null) videFile = await extractToS3File(data.video[0], productId);
        if (data.avatar !== null) avatar = await extractToS3File(data.avatar[0], productId);
        if (data.urlImages !== null) {
            for (let i = 0; i < data.urlImages.length; i++) {
                const urlImage = await extractToS3File(data.urlImages[i], productId);
                urlImagesMas.push(urlImage)
            }
        }

        // console.log(avatar);
        const urlImages = urlImagesMas.map(c => {
            const p: FileImage = {
                fileId: c?.fileId,
                key: c?.key,
                bucketName: productId
            }
            return p;
        })
        // console.log(urlImages);        

        const prodToBackand: Product = {
            id: productId,
            title: data.title,
            price: data.price,
            description: data.description,
            avatar: {
                fileId: avatar!.fileId,
                key: avatar!.key,
                bucketName: productId
            },
            urlImages: urlImages,
            video: {
                fileId: videFile!.fileId,
                key: videFile!.key,
                bucketName: productId
            }
        }
        // console.log(prodToBackand);        

        const prod = await addProductTestApi(prodToBackand);
        reset()
    }

    const ProgressBar = ({ value }) => {
        return (
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                    className="bg-blue-600 h-4 transition-all duration-300"
                    style={{ width: `${value}%` }}
                ></div>
            </div>
        );
    };

    return (
        <div className='flex flex-col '>
            <form onSubmit={handleSubmit(onSubmitMy)} >
                <div className='flex flex-col gap-3'>

                    <div className='flex gap-2.5'>
                        <label>Title
                            <input type="text"
                                {...register('title', {
                                    required: "Поле обязательно к заполнению",
                                    minLength: { value: 5, message: "от 5 символов" }
                                })}
                                className='bg-amber-50 rounded-2xl' />
                        </label>
                        {errors?.title && <p className=' text-red-600 '>{errors?.title?.message || "Error title!"}</p>}
                    </div>

                    <div className='flex gap-2.5'>
                        <label>Price
                            <input type="number"
                                {...register('price', {
                                    required: "Поле обязательно к заполнению",
                                    min: 0,
                                    max: { value: 1000, message: "Не больше 1000" }

                                })}
                                className='bg-amber-50 rounded-2xl' />

                        </label>
                        {errors?.price && <p className=' text-red-600'>{errors?.price?.message || "Error price!"}</p>}
                    </div>

                    <div className='flex gap-2.5'>
                        <label>Description
                            <input type="text"
                                {...register('description', {

                                })}
                                className='bg-amber-50 rounded-2xl' />

                        </label>
                    </div>

                    <div className='flex gap-2.5'>
                        <label>Аватар продукта
                            <input type="file"
                                {...register('avatar')}
                                className='bg-amber-50 rounded-2xl' />

                        </label>
                    </div>

                    <div className='flex gap-2.5'>
                        <label>Дополнительное фото
                            <input type="file" multiple
                                {...register('urlImages')}
                                className='bg-amber-50 rounded-2xl' />
                        </label>
                    </div>

                    <div>
                        <label>Видео
                            <input type='file' {...register('video')}
                                className='bg-amber-50 rounded-2xl' />
                            
                        </label>
                    </div>

                    <input type='submit' disabled={!isValid}
                        className='bg-blue-400 rounded-2xl text-amber-50' />
                </div>
            </form>

            <div className="p-8 max-w-md mx-auto">
                <h1 className="mb-4 text-xl font-bold">Загрузка...</h1>
                <ProgressBar value={progress} />
                <p className="mt-2 text-sm text-gray-600">{progress}%</p>
            </div>

        </div >
    );

}

export { AddProductPage };



