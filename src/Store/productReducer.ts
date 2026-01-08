import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";

import {
  ProductState,
  PageOffSet,
  Product,
  FormProduct,  
} from "../Components/types";
import {
  addProductApi,
  deleteProductApi,
  getProductIdApi,
  getProductsApi,
} from "../api/productApi";


const initialState: ProductState = {
  products: [],
  avatarUrls: {},
  error: null,
  loader: null,
  count: 0,
  addProduct: "",
  product: null,
};

//GetAllProduct
export const GetAllProduct = createAsyncThunk<Product[], PageOffSet, { rejectValue: string }>
  ("products/LookProduct",
    async function (page: PageOffSet, { rejectWithValue }) {
    const response = await getProductsApi(page.offset, page.limit);

    if (response.status !== 200) {
      return rejectWithValue("Error server");
    }
   // console.log(response.data.result);
    
    return response.data.result;
  }
);

//getProductId
export const getProductId = createAsyncThunk<
  Product,
  string,
  { rejectValue: string }
>("products/getProductId", async function (id: string, { rejectWithValue }) {
  const response = await getProductIdApi(id);  
  
  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }

  return response.data.result;
});


//AddProducts
export const AddProducts = createAsyncThunk<
  string,
  FormProduct,
  { rejectValue: string }
  >("products/AddProducts", async function (product: FormProduct, { rejectWithValue }) {
  
    const response = await addProductApi(product);
    if (response.status !== 200) {
      return rejectWithValue("Error server");
    }
    return response.data.result;
  }
);


//TestProduct
export const TestProduct = createAsyncThunk<
  string,
  FormProduct,
  { rejectValue: string }
>(
  "products/TestProduct",
  async function (product: FormProduct, { rejectWithValue }) {
    console.log(product);
    const response = await addProductApi(product);
    if (response.status !== 200) {
      return rejectWithValue("Error server");
    }
    return response.data.result;
  }
);


//DeleteProducts
export const deleteProduct = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("products/DeleteProducts", async function (id, { rejectWithValue }) {
  const response = await deleteProductApi(id);
  console.log(response);

  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }

  return response.data.result;
});


/////////////////////////Slice
export const productSlice = createSlice({
  name: "products",

  initialState,
  reducers: {
    changeCount: (state: ProductState, action: PayloadAction<number>) => {
      state.count = action.payload;
    },
  },
  extraReducers: (builder) => {
     
    builder.addCase(GetAllProduct.pending, (state: ProductState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(GetAllProduct.fulfilled, (state: ProductState, action) => {
     // console.log(action);      
      state.products = action.payload;      
      state.loader = null;      
      
      state.products.map(p => {        
        
        if (!state.avatarUrls[p.avatar.fileId]) {
          state.avatarUrls[p.avatar.fileId] = { url: null };
        }
      })
      })       

    builder.addCase(GetAllProduct.rejected, (state: ProductState) => {
      state.error = "error server";
      state.loader = null;
    });

    builder.addCase(AddProducts.pending, (state: ProductState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(AddProducts.fulfilled, (state: ProductState, action) => {
      state.addProduct = `Продукт id:${action.payload} добавлен`;
      state.count += 1;
      state.loader = null;
    });

    builder.addCase(AddProducts.rejected, (state: ProductState) => {
      state.error = "error server";
      state.loader = null;
    });

    builder.addCase(getProductId.pending, (state: ProductState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(getProductId.fulfilled, (state: ProductState, action) => {
      state.product = action.payload;
      state.loader = null;
    });

    builder.addCase(getProductId.rejected, (state: ProductState) => {
      state.error = "error server";
      state.loader = null;
    });

    builder.addCase(deleteProduct.fulfilled, (state: ProductState) => {
      state.count -= 1;     
   
        state.loader = null;
    });
  },
});

 
export const { changeCount } = productSlice.actions;

export default productSlice.reducer;
