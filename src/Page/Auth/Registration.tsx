import { useLocation, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../Store/Hook";
import { AddUserDb, getUserOnEmail } from "../../Store/UserReducer";
import FormMy from "./FormMy";


const Registration = () => {

    const navigate = useNavigate();
    const { location } = useLocation().state || "/"

    const title = "Registration"
    const dispatch = useAppDispatch();
    const { user } = useAppSelector(state => state.usersState)

    const onSubmit = (email: string, password: string) => {       
        console.log(user);
        
         dispatch(getUserOnEmail({email, password}))       
        
        // if (user)
        //     navigate("/error", { state: { message: "such user is already exist " } })
        // else {
        //     dispatch(AddUserDb({ email, password }))
        //     navigate(location)            
        // }
    }

    return (
        <div className=" flex flex-col gap-3 items-center justify-between w-full h-full ">
            <FormMy title={title} onSubmit={onSubmit} />

        </div>
    );

}

export default Registration;