import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import Fab from "@mui/material/Fab";
import TextField from "@mui/material/TextField";
import { useAppDispatch, useAppSelector } from "../../../Store/Hook";
import {
  dicrementProductChange,
  incrementProductChange,
} from "../../../Store/basketReducer";
import { useEffect, useState } from "react";


const ProductCountBasket = (prodId: { prodId: string }) => {
 // console.log(prodId);
  const [ count, stateCount] = useState(1);
  const dispatch = useAppDispatch();
  
  const { productsBucketState: productsBusketState } = useAppSelector(
    (state) => state.backet
  );

  const countProd = (id: string) => {       
    const count = productsBusketState.find((p) => p.product.id === id)?.count ?? 1
    
    stateCount(count)    
  };

  useEffect(() => {
    countProd(prodId.prodId);
  },[dispatch, productsBusketState])

  return (
    <div className="flex flex-col gap-2 justify-center">
      <Fab
        size="small"
        color="secondary"
        aria-label="add"
        onClick={() => {
          dispatch(incrementProductChange(prodId.prodId)) 
          
        }}
      >
        <Add />
      </Fab>

      <TextField
        sx={{ width: 60 }}
        id="outlined-number"
        value={count}
        type="number"
        slotProps={{
          inputLabel: {
            shrink: true,
          },
        }}
      />
      <Fab
        size="small"
        color="secondary"
        aria-label="add"
        onClick={() => {
          dispatch(dicrementProductChange(prodId.prodId)) 
          
        }}
      >
        <Remove />
      </Fab>
    </div>
  );
};

export default ProductCountBasket;
