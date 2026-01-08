import { useAppSelector } from "../../../Store/Hook"

const PriceAllProducts = () => {  

    const priceBucket = useAppSelector(state => state.backet.priceBucket)
    const countGeneral = useAppSelector(state => state.backet.countGeneraLBacket)
    //console.log(priceBucket, " cc", countGeneral);

    return (
        <div className=" bg-blue-400 text-blue-50 flex flex-col shadow-2xs rounded-2xl min-w-full">
            <h3>Ваша корзина:</h3>
            <p>Товаров : {countGeneral}</p>
            <p>Цена : {priceBucket} $</p>
        </div>
    );

}

export default PriceAllProducts;