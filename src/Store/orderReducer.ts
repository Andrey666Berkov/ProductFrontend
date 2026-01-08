import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OrderType, StateOrderType } from "../Components/types";
import { getAllOrderApi, newOrderApi } from "../api/orederApi";


//DelteProdutInBusket
export const CreateOrder = createAsyncThunk<
  OrderType,
  OrderType,
  { rejectValue: string }
  >("order/CreateOrder", async function (newOrderRequest: OrderType, { rejectWithValue }) {          
    const response = await newOrderApi(newOrderRequest);     
    if (response.status !== 200) {
      return rejectWithValue("Error server");
  }  
    return response.data;  //string
  }
);

//GetAllOrder
export const GetAllOrder = createAsyncThunk<
  OrderType[],
  string,
  { rejectValue: string }
  >("order/GetAllOrder", async function (userId:string, { rejectWithValue }) {          
    const response = await getAllOrderApi(userId);
    console.log(response);
    
    if (response.status !== 200) {
      return rejectWithValue("Error server");
  }  
    return response.data;  //OrderType[]
  }
);


const initialState: StateOrderType = {
  orders: [],
  
};

export const orderSlice = createSlice({
  name: "backet",
  initialState,
  reducers: { 
     totalPriceProduct(state: StateOrderType) {
      
    }
  },
 extraReducers: (builder) => {
    builder.addCase(CreateOrder.pending, (state: StateOrderType) => {
      
    });

   builder.addCase(CreateOrder.fulfilled, (state: StateOrderType, action: PayloadAction<OrderType>) => {
           state.orders.push(action.payload);
   });

    builder.addCase(CreateOrder.rejected, (state: StateOrderType) => {
      
    });
    builder.addCase(GetAllOrder.pending, (state: StateOrderType) => {
      
    });

   builder.addCase(GetAllOrder.fulfilled, (state: StateOrderType, action) => {
     console.log(action.payload);
     
          state.orders = action.payload; 
   });

    builder.addCase(GetAllOrder.rejected, (state: StateOrderType) => {
      
    });
  },
  
});


export const { 
  totalPriceProduct,  
} = orderSlice.actions;
export default orderSlice.reducer;
