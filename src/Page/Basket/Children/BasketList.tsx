import * as signalR from "@microsoft/signalr";
import { useAppDispatch, useAppSelector } from "../../../Store/Hook";
import ProductBasketItem from "./ProductBasketItem";

import { useEffect } from "react";
import {  GetAllProductsFromBusket } from "../../../Store/basketReducer";
import PriceAllProducts from "./PriceAllProducts";
import OrderList from "./Order/OrederList";

const BasketList = () => {
    const bucketState = useAppSelector(state => state.backet.productsBucketState);
    const user = useAppSelector(state => state.usersState.user);
    const dispatch = useAppDispatch();   

    useEffect(() => {
        if (user?.id) {
            const connection = new signalR.HubConnectionBuilder()
                .withUrl("http://localhost:5094/order")
                .withAutomaticReconnect()
                .build();
    
            connection.on("OrderMessage", (userId: string) => {
                console.log(userId);
                dispatch(GetAllProductsFromBusket(userId));
            });

            connection
                .start()
                .then(() => {
                    console.log("SignalR connection established");
                })
                .catch((err) => {
                    console.error("SignalR connection error: ", err);
                });
            
            dispatch(GetAllProductsFromBusket(user.id));
            
            return () => { 
                connection.stop().then(() => {
                    console.log("SignalR connection stopped");
                });
            }
        }

    }, [user?.id, dispatch]);

    if (!bucketState?.length) {
        return (
            <div className="w-full  p-6 text-center text-gray-500">
                Корзина пуста
            </div>
        );
    }

    return (
        <div className="w-full flex flex-col gap-6">
            {/* Список товаров */}
            <div className="flex flex-col gap-4">
                {bucketState.map((prodBasket, i) => (
                    <div
                        key={prodBasket.product.id + i}
                        className=" shadow-sm rounded-xl p-4 flex items-center gap-4">
                        <ProductBasketItem {...prodBasket} />
                    </div>
                ))}
            </div>

            {/* Итоговая цена */}
            <div className=" shadow-md bg-amber-500 rounded-xl p-4 flex justify-between items-center">
                <span className="text-lg font-semibold">Итого:</span>
                <PriceAllProducts />
            </div>
            <OrderList />
        </div>
    );
};

export default BasketList;
