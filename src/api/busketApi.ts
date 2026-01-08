import axios, { AxiosResponse } from "axios"
import { Product, Envelope, ProductOfBasket,  } from "../Components/types";
import { data } from "react-router";

const url="http://localhost:5094/api/"

const productApi=axios.create({baseURL:url});



//addProduct
export const deleteProductInBusketapi=async (deleteProduct: {userId:string, productId:string})=>{
    const res=await productApi
    .post<Envelope<string>>(`/Busket/deleteProductInBusket`, deleteProduct)

   // console.log(res.data.result);
    return res;
}

//getAllProductBucket
export const getAllProductsFromBusketApi=async (userId:string)=>{
        console.log(userId);
    const res=await productApi
    .get<Envelope<Product[]>>(`/Busket/${userId}/getAllproductInBusket`, {
        params:{
            userId
        }           
    })

   // console.log(res.data.result);
    return res;
}

export const addProductToBusketApi = async (
    product:{ userId: string; product: Product; }) => {
    
      //  console.log(product);
    const res=await productApi
    .post<Envelope<Product>>(`/Busket/AddProductToBasket`, product,{
        headers:{
            "Content-Type": "application/json",
        }    
    })

   // console.log(res.data.result);
    return res;
}


