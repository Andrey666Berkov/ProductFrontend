import axios from "axios";
import { Envelope, OrderType,  ResultMy } from "../Components/types";
import { PayloadAction } from "@reduxjs/toolkit";

const url="http://localhost:5146/api/order"

const productApi = axios.create({ baseURL: url });

//newOrder
export const newOrderApi=async (newOrder:OrderType)=>{
    const res=await productApi
    .post<OrderType>(`/neworder`, newOrder)

   console.log(res);
    return res;
}

//getAllOrder
export const getAllOrderApi=async (userId:string)=>{
    const res=await productApi
    .get<OrderType[]>(`/allorder/${userId}`)
    console.log(res.data);
    return res;
}


