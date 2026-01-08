
import Typography from '@mui/material/Typography';
import {  ProductOfBasket } from '../../../Components/types';
import Button from '@mui/material/Button';
import { useAppDispatch, useAppSelector } from '../../../Store/Hook';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import Checkbox from '@mui/material/Checkbox';
import { checkedItem, DeleteProductInBusket, totalProduct } from '../../../Store/basketReducer';
import ReactPlayer from 'react-player'
import ProductCountBasket from './ProductCountBasket';
import { useState } from 'react';


const ProductBasketItem = (prodBasket: ProductOfBasket,) => {
    const dispatch = useAppDispatch()    
    const {user}=useAppSelector(state=>state.usersState)    
    
    const del = () => {
        if (user) {
            const deleteProduct: {userId:string, productId:string} = {
                userId: user.id,
                productId: prodBasket.product.id
            }
            dispatch(DeleteProductInBusket(deleteProduct))
        } else {
            return
        }
    } 

    const checkedChange = (prodBasket:ProductOfBasket) => {
       
        dispatch(checkedItem(
            { prodId: prodBasket.product.id, isChecked: !prodBasket.isChecked }));
        dispatch(totalProduct());
    }
    return (
        <div className='flex  gap-1 bg-amber-200 rounded-2xl shadow-2xl w-full'>  
            
            <Checkbox checked={prodBasket.isChecked} onChange={() => checkedChange(prodBasket)} />
            
            <div className=' max-w-50 max-h-50 w-full'>
                <img src={prodBasket.product.avatarUrl} />
            </div>
            <div className='flex flex-col justify-between my-3'>

                <Typography gutterBottom variant="h6" component="div">
                    {prodBasket.product.title}
                </Typography>
                <div>
                    <Button variant="outlined"
                        onClick={del}
                        sx={{ maxWidth: 60 }}
                        startIcon={<DeleteForeverIcon />}>
                    </Button>
                </div>
            </div>

            <div>
                <Typography color='blue' gutterBottom variant="h6" component="div">
                    Price:{prodBasket.product.price} $
                </Typography>
            </div>
             <ProductCountBasket prodId={prodBasket.product.id}/> 
            <div>
                <ReactPlayer light width="240px" height="100%" src='https://www.youtube.com/watch?v=FoSgDtqb0Zc'/>
            </div>
        </div >
    );

}

export default ProductBasketItem;