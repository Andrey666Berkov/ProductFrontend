import { Link, useNavigate, } from "react-router";

import FormMy from "./FormMy";
import { useAppDispatch, useAppSelector } from "../../Store/Hook";
import { LoginResponse } from "../../Store/UserReducer";


const Login = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const user = useAppSelector(state => state.usersState.user)

    const title = "Login"
    
    const onSubmit = (email: string, password: string) => {
        dispatch(LoginResponse({ email, password }))
        navigate("/")
    }

    return (
        <div className=" flex flex-col gap-3 items-center justify-between w-full h-full ">
            <FormMy title={title} onSubmit={onSubmit} />
            <Link to="/registration" >or Register</Link>
        </div>
    );

}

export default Login;