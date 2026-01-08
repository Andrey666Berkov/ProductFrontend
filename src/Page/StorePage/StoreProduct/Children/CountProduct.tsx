
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { changeCount, GetAllProduct } from '../../../../Store/productReducer';
import { useAppDispatch, useAppSelector } from '../../../../Store/Hook';


const CountProduct = () => {
    const dispatch = useAppDispatch();
    const count = useAppSelector(state => state.products.count)
   // console.log(count);
    return (
        <div className=" flex gap-3">
            <Fab color="primary" aria-label="add" onClick={
                () => dispatch(changeCount(count - 1))
            }>
                <HorizontalRuleIcon />
            </Fab>
            <TextField
                id="outlined-number"
                label="Number"
                type="number"
                value={count}
                slotProps={{
                    inputLabel: {
                        shrink: true,
                    },
                }}
            />
            <Fab color="primary" aria-label="add" onClick={() => dispatch(changeCount(count + 1))}>
                <AddIcon />
            </Fab>
            <Button 
            variant="contained" 
            size="small" 
            onClick={() => dispatch(GetAllProduct({ offset: 0, limit: count }))}>
                UpdateList
            </Button>
        </div>
    );
}

export default CountProduct;