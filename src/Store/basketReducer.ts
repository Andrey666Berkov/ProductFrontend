import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";

import { StateBacketType,    Product,   ProductOfBasket,  } from "../Components/types";
import { addProductToBusketApi,deleteProductInBusketapi,getAllProductsFromBusketApi } from "../api/busketApi";


//AddProducts
export const GetAllProductsFromBusket = createAsyncThunk<
  Product[],
  string,
  { rejectValue: string }
>( "busket/GetAllProductsFromBusket", async function (id:string, { rejectWithValue }) {           
    const response = await getAllProductsFromBusketApi(id);
   // console.log(response);    
    if (response.status !== 200) {
      return rejectWithValue("Error server");    }
    return response.data.result;  //Product[]
  }
);

//DelteProdutInBusket
export const DeleteProductInBusket = createAsyncThunk<
  string,
  {userId:string, productId:string},
  { rejectValue: string }
  >("busket/DeleteProductInBusket", async function (deleteProduct: {userId:string, productId:string}, { rejectWithValue }) {          
    const response = await deleteProductInBusketapi(deleteProduct);     
    if (response.status !== 200) {
      return rejectWithValue("Error server");
  }  
    return response.data.result;  //Product[]
  }
);

//AddProductsToBusket
export const AddProductsToBusket = createAsyncThunk<
   Product,
  { userId: string; product : Product; },
  { rejectValue: string }
  >("busket/AddProductsToBusket", async function (prod: { userId: string; product: Product;}, { rejectWithValue, getState }) {
    // console.log(product); 
    const states = getState() as RootState; 
    console.log("Кол-во prod in StateBucket: " + states.backet.productsBucketState.length);
    const prodInBucket = states.backet.productsBucketState.find(c=>c.product.id===prod.product.id)
    
    console.log("ProductID:  "+ prod.product.id);     
    console.log("Найден ли новый Prod в  bucket :"+JSON.stringify(prodInBucket?.product.id));        
     
    if (!prodInBucket) {
        console.log("Отправка product в бэкэнд ");
        const response = await addProductToBusketApi(prod);
      
        if (response.status !== 200) {
          return rejectWithValue("Error server");
        }
        return response.data.result; 
    }
      console.log("уже есть такой продукт ");
      return prod.product; 
  }  
);

// Define the initial state using that type
const initialState: StateBacketType = {
  productsBucketState: [],
  emptyBacket: false,
  bucketPage: false,
  countGeneraLBacket: 0,
  priceBucket: 0
};

export const basketSlice = createSlice({
  name: "basket",
  initialState,

  reducers: {
    totalProduct(state: StateBacketType) {
      state.countGeneraLBacket = 0;
      state.priceBucket = 0;
      state.productsBucketState.map(item =>{
        if (item.isChecked) {
          state.countGeneraLBacket += item.count
          state.priceBucket += item.count * item.product.price
          console.log(item);          
        }
      }      
      )
    //  console.log(state.priceBucket)
    },

    clearBusket(state: StateBacketType) {
       state.productsBucketState=[];
    },

    checkedItem(state: StateBacketType, action: PayloadAction<{ prodId: string, isChecked: boolean }>) {
      //console.log(action.payload.prodId);      
      state.productsBucketState.forEach(p => {
        if (p.product.id === action.payload.prodId) {
          p.isChecked = action.payload.isChecked;
        // console.log(JSON.stringify(p.isChecked));          
        }
            
      });
    },

    incrementProductChange(state: StateBacketType, action: PayloadAction<string>) {      
      const prodOfbusket = state.productsBucketState.find(p => p.product.id === action.payload)
      prodOfbusket!.count += 1;
      state.countGeneraLBacket += 1;
       state.priceBucket+=prodOfbusket?.product.price ?? 0
    },

    dicrementProductChange(state: StateBacketType, action: PayloadAction<string>) {
      const prodOfbusket = state.productsBucketState.find(p => p.product.id === action.payload)
      if (prodOfbusket!.count > 1) {
        prodOfbusket!.count -= 1;
        state.countGeneraLBacket -= 1;
        state.priceBucket-=prodOfbusket?.product.price ?? 0
      }
    },      
  },
 extraReducers: (builder) => {
  ///////////////////////////////////
    builder.addCase(AddProductsToBusket.pending, (state: StateBacketType) => {
      state.emptyBacket = true;
      state.bucketPage = true;
    });   
   

   builder.addCase(AddProductsToBusket.fulfilled, (state: StateBacketType,
     action: PayloadAction<Product>) => {
     
     const productExistBusket = state.productsBucketState.findIndex(c => c.product.id === action.payload.id)
     
     if (productExistBusket > -1) {
       console.log("добавляем +1 count");           
       state.productsBucketState[productExistBusket].count += 1;
       
       const counProd = state.productsBucketState.find(c => c.product.id === action.payload.id)
       console.log("Product: ",counProd?.product.id," count: ", counProd?.count);
     } else {
       console.log("Это первый Prod в корзине busketState добавляем продукт");
       const productOfBasket: ProductOfBasket = {
         product:action.payload,
         count: 1,  
        isChecked: true,
       }       
       state.productsBucketState.push(productOfBasket)      
     }
     state.countGeneraLBacket += 1
     state.priceBucket+=action.payload.price
     console.log("add Количество prod В stateBucket: ", JSON.stringify(state.productsBucketState.length));     
   });

   
    builder.addCase(AddProductsToBusket.rejected, (state: StateBacketType) => {
      state.emptyBacket = false;
      state.bucketPage = false;
    });
///////////////////////////////////
    builder.addCase(GetAllProductsFromBusket.pending, (state: StateBacketType) => {
      state.emptyBacket = true;
      state.bucketPage = true;
    });

   builder.addCase(GetAllProductsFromBusket.fulfilled, (state: StateBacketType,
     action: PayloadAction<Product[]>) => {  
     state.countGeneraLBacket = 0;
     state.priceBucket = 0;//очищаем общее число товаров
     //console.log(JSON.stringify(state));
     
     state.productsBucketState = action.payload.map(p => {  
       const oldProdState = state.productsBucketState.find(c => c.product.id === p.id) 
       //console.log("All prodstate: "+prodState?.count);       
       const productOfBasket: ProductOfBasket = {
         product: p,
         count: oldProdState?.count ?? 1,
         isChecked: oldProdState?.isChecked ?? true,
       }
       if (productOfBasket.isChecked) {
         state.countGeneraLBacket += oldProdState?.count ?? 0
       state.priceBucket+=oldProdState?.product.price*oldProdState?.count ?? 0
       }
       
       return productOfBasket;
      });
     // console.log(state.productsBusketState);
      state.bucketPage = true;
   });

    builder.addCase(GetAllProductsFromBusket.rejected, (state: StateBacketType) => {
      state.emptyBacket = false;
      state.bucketPage = false;
    });

    ///////////////////////////////////
    builder.addCase(DeleteProductInBusket.pending, (state: StateBacketType) => {
      state.emptyBacket = true;
      state.bucketPage = true;
    });

   builder.addCase(DeleteProductInBusket.fulfilled, (state: StateBacketType, action: PayloadAction<string>) => {
            state.productsBucketState=state.productsBucketState.filter(c=>c.product.id!==action.payload)
   });

    builder.addCase(DeleteProductInBusket.rejected, (state: StateBacketType) => {
      state.emptyBacket = false;
      state.bucketPage = false;
    });


  },
  
});

export const {    
  dicrementProductChange,
  incrementProductChange,
  totalProduct,
  clearBusket,
  checkedItem
} = basketSlice.actions;
export default basketSlice.reducer;
