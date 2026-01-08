import { useParams } from "react-router";
import { useAppDispatch, useAppSelector } from "../../Store/Hook";
import { getProductId } from "../../Store/productReducer";
import { useEffect } from 'react';
import ProductItem from "./StoreProduct/Children/ProductItem";

const ProductPage = () => {   
    
    const { id } = useParams<string>();
   
    const dispatch = useAppDispatch()
    const prod = useAppSelector(state => state.products.product)

    useEffect(() => {
        dispatch(getProductId(id!))
        
        
    }, [dispatch, id])

    return (
        <div className='flex  gap-1 bg-amber-200 rounded-2xl shadow-2xl w-full'>
            <ProductItem {...prod} inPage={true} />
        </div>
    );

}

export { ProductPage };