import OrderItem from "./OrderItem";
import { useAppDispatch, useAppSelector } from "../../../../Store/Hook";
import { useEffect } from "react";
import { GetAllOrder } from "../../../../Store/orderReducer";
import { recomposeColor } from "@mui/material";

const OrderList = () => {      
    const dispatch = useAppDispatch();
    const {orders}=useAppSelector(state=>state.orderState)
   // console.log(orders);
    const {user}=useAppSelector(state=>state.usersState)
    
    //  useEffect(() => {
    //        console.log(user?.id);
           
    //          if (user?.id) {
    //         dispatch(GetAllOrder(user.id));
    //     }               
    //  }, [])
    
       useEffect(() => {
             if (user?.id) {
            dispatch(GetAllOrder(user.id));
        }               
       }, [dispatch, user?.id])
   
    
   
   
    if (orders?.length === 0 || !orders) {
        return <h1>Нет покупок</h1>
    }   
    return (
        
        <div className=" flex items-start flex-col gap-5 flex-wrap justify-center h-1/3 w-full">
            <h1>Купленные товары</h1>
            {orders.map((order,i) => (
                <OrderItem key={order.id ?? ""+i}  {...order} />))}            
        </div>
    );
}

export default OrderList;