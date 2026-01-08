import CountProduct from "./Children/CountProduct";
import ProductList from "./Children/ProductList";



const StoreProducts = () => {
    return (
        <div className=" flex flex-col gap-3 items-center justify-between w-full h-full ">
            <h2>Look Product</h2>
            <CountProduct />
            <ProductList/>
        </div>
    );

}

export default StoreProducts;