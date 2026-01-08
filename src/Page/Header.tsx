import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Storefront from '@mui/icons-material/Storefront';
import Login from '@mui/icons-material/Login';
import AddShoppingCart from '@mui/icons-material/AddShoppingCart';
import Build from '@mui/icons-material/Build';
import Logout from '@mui/icons-material/logout';
import { useAppSelector } from '../Store/Hook';
import { Link } from 'react-router';
import { UserState } from '../Components/types';
import IconButton from '@mui/material/IconButton';



const Header = () => {

    const { user }: UserState = useAppSelector(state => state.usersState)
    const countGeneralBasket = useAppSelector(state => state.backet.countGeneraLBacket)

    return (
        <div className=" flex gap-3 items-center justify-between w-full h-full ">
            <div className="">
                {user ? <p>{user.email}</p> : <p></p>}
            </div>
            <div className="flex gap-4">
                <Link to="/store"> <Storefront />Store</Link>
                <Link to="/basket" >
                    <ShoppingCartIcon />Basket
                </Link>
                <Link to="/addproduct" >
                    <AddShoppingCart />AddProduct
                </Link>
                <Link to="/test" >
                    <Build />TEST
                </Link>

            </div>
            <div className="my-3 flex gap-2" >
                {!user ?
                    <Link to="/login" >
                        <Login />Login
                    </Link> :
                    <Link to="/logout" >
                        <Logout />LogOut
                    </Link>
                }

                <Link to="/basket" >
                    <IconButton className='relative'>
                        <ShoppingCartIcon fontSize="small" />
                        <div className=' absolute top-0 right-1 text-sm rounded-3xl bg-blue-300'>{countGeneralBasket}</div>
                    </IconButton>
                </Link>

            </div>
        </div>
    );

}

export default Header;