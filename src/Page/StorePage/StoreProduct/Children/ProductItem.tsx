import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import {  Product } from '../../../../Components/types';
import Button from '@mui/material/Button';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import Delete from '@mui/icons-material/delete';
import { useAppDispatch, useAppSelector } from '../../../../Store/Hook';
import { Link, } from 'react-router';
import { AddProductsToBusket } from '../../../../Store/basketReducer';
import { deleteProduct } from '../../../../Store/productReducer';

const ProductItem = (prod: Product) => {
  const dispatch = useAppDispatch();
  const {user} =useAppSelector(state=>state.usersState)
    
  const addToBasket = (prod: Product) => {   
   // console.log(user);
    
    const ProdUserofBusket: { userId: string, product: Product } = {
        userId:user!.id,
        product:prod
    }
    dispatch(AddProductsToBusket(ProdUserofBusket))
  }  

  const deleteProd = (id: string) => {
    dispatch(deleteProduct(id))
  }

  return (   
    <Card sx={{
      maxWidth: 320, maxHeight: 550, borderRadius: 10, boxShadow: 10, display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', alignItems: 'center'
    }}>      
      <CardActionArea sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
        <Link to={{pathname:`/store/${prod.id}/product`}}>
          <CardMedia
            sx={{ borderRadius: 10, boxShadow: 10, maxWidth: 150 }}
            component="img"
            image={ prod.avatarUrl}
            alt="green iguana"
          /></Link>
        <Typography color='blue' gutterBottom variant="h6" component="div" >
          Price:{prod.price}$
        </Typography>
      </CardActionArea>

      <Typography gutterBottom variant="h6" component="div">
        {prod.title}
      </Typography>

      <Typography variant="body2" fontSize={12
      } sx={{ color: 'text.secondary' }}>
        {prod.description}
      </Typography>
      <CardContent>
        <div className='flex justify-center gap-3 '>
          <Button variant="contained" size="small"
            onClick={() => addToBasket(prod)}>
            <AddShoppingCartIcon />
          </Button>

          <Button variant="contained" size="small"
            onClick={() => deleteProd(prod.id)}>
            <Delete />
          </Button>
        </div>
      </CardContent>

    </Card >
  );
}
export default ProductItem;