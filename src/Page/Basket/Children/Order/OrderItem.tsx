
import Typography from '@mui/material/Typography';
import {  OrderType, Product } from '../../../../Components/types';
import {  useEffect, useState } from 'react';
import { useAppSelector } from '../../../../Store/Hook';


const OrderItem = (order: OrderType) => {
    //console.log(order);
    const products = useAppSelector(state => state.products.products)

    //console.log(products);
    
    const [imgState, setImgState ] = useState<(Product | undefined)[]>()
    
    useEffect(() => {
        const orderItems = order.orderItems.map(orderItem => {
  //          console.log(orderItem.productId);
            const prods = products.find(prod => {
                if (prod.id === orderItem.productId)                    
                    return prod
            })
          //  console.log(prods);
            return prods
        })
        setImgState(orderItems)
        // console.log(orderItems);      
        
    },[]);


    return (
        <div className="flex items-center gap-4 bg-amber-200 rounded-2xl shadow-lg p-3 w-full">

            {/* Картинка */}
            <div className="w-12 h-12 rounded overflow-hidden flex-shrink-0">
                <img
                    //src={prodBasket.product.avatarUrl}
                    className="w-full h-full object-cover"
                // alt={prodBasket.product.title}
                />
            </div>

            {/* Название и цена */}
            <div className="flex flex-col flex-grow">
                <Typography variant="h5">
                    Заказ N {order.userId}
                </Typography>
                
                <div className='flex max-w-15 max-h-15 gap-3 w-full'>
                    {imgState && imgState.map((prod, i) => {
                        return(<img key={prod?.id ?? ""+i} src={prod?.avatarUrl} />)
                    })}
                </div>

                <Typography color="blue" variant="subtitle1">
                    Price: {order.id} $
                </Typography>
            </div>
        </div>
    );

}

export default OrderItem;