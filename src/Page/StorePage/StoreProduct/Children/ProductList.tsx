
import { useEffect, useState } from "react";
import { useFilterMy } from "../../../../Components/hook/useFilterMy";
import { useSortMy } from "../../../../Components/hook/useSortMy";
import { useAppDispatch, useAppSelector } from "../../../../Store/Hook";
import {  GetAllProduct } from "../../../../Store/productReducer";
import ProductItem from "./ProductItem";

const ProductList = () => {

    const [filterText, setFilterText] = useState("")
    const [filterText2, setFilterText2] = useState("")
    const [sortAsc, setSortASc] = useState("Asc")
    const [chesk, setChesk] = useState(true)

    const { products, count } = useAppSelector(state => state.products)
         
    const dispatch = useAppDispatch();

    const productsFilter = useFilterMy(products, filterText2);

   // const productsSort = useSortMy(productsFilter, sortAsc);

    useEffect(() => {
        dispatch(GetAllProduct({ offset: 0, limit: count }));
    }, [dispatch]); // зависимость count

    
    
    return (
        <div className="flex flex-col items-center ">
            <div className="flex my-5 gap-3 ">
                <input className=" bg-amber-50 shadow-2xl rounded-2xl"
                    type='text'
                    placeholder="  search"
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                ></input>
                <button className=" bg-blue-300 shadow-2xl rounded-md"
                    onClick={() => {
                        setFilterText2(filterText)
                    }} >Change</button>
            </div>
            <div>
                <p><input
                    type='radio'
                    value='Asc'
                    checked={chesk}
                    onChange={(e) => {
                        setSortASc(e.target.value)
                        setChesk(true)
                    }
                    }
                />Asc</p>
                <p><input
                    type='radio'
                    value='Desc'
                    checked={!chesk}
                    onChange={(e) => {
                        setSortASc(e.target.value)
                        setChesk(false)
                    }
                    } />Desc</p>
            </div>

            <div className=" flex gap-5 flex-wrap justify-center h-1 /3">
                {productsFilter.map(prod => {                    
                    return <ProductItem key={prod.id} {...prod} />
                })}
            </div>

        </div>

    );
}

export default ProductList;