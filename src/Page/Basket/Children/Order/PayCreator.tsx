import Button from '@mui/material/Button';
import { useAppDispatch, useAppSelector } from "../../../../Store/Hook";
import { CreateOrder } from "../../../../Store/orderReducer";
import { OrderType } from "../../../../Components/types";


const PayCreator = () => {
    const price = useAppSelector(state => state.backet.priceBucket);
    const count = useAppSelector(state => state.backet.countGeneraLBacket);
    const prodBusketIsChecked = useAppSelector(state => state.backet.productsBucketState);
    const user = useAppSelector(state => state.usersState.user);
    const dispatch = useAppDispatch();
    
    const createOrder = () => {
        if (user) {
            const orderItemIsChecked = prodBusketIsChecked.filter(p => p.isChecked)
            
            const ordersItems = orderItemIsChecked.map(c => {
                return {
                    productId: c.product.id,
                    count: c.count,
                    price: c.product.price
                }
            })

            const newOrderRequest: OrderType = {
                id: null,
                userId: user.id,
                orderItems: ordersItems
            }
            console.log(ordersItems);
        
            dispatch(CreateOrder(newOrderRequest))
        }
    }

    return (   
        <div className="bg-blue-400 w-full h-max text-1xl text-white p-1 rounded-2xl">
            <Button className="w-full" variant="contained" color="success"
            onClick={createOrder}>Купить</Button>
            <p className=" text-3xl text-black">Ваша корзина</p>
            <p className=" ">Количество товаров: <span className="font-bold text-black">{count}</span></p>
            <h1>общая стоимость товаров: <span className="font-bold text-black">{price}</span> </h1>            
        </div>         
  );

}

export default PayCreator;
