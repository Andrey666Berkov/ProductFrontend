import Button from "@mui/material/Button";
import { useAppDispatch, useAppSelector } from "../../Store/Hook";
import { logOutUser } from "../../Store/UserReducer";
import { useNavigate } from "react-router";

const LogOut = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector(state => state.usersState.user)
    const navigate = useNavigate();

    const logoutInPage = () => {
        dispatch(logOutUser(user!.id));
        navigate("/login")
    };

    return (
        <div className=" flex flex-col gap-3 items-center justify-between w-full h-full ">
            <Button variant="contained" onClick={logoutInPage}>LogOut</Button>
        </div>
    );

}

export default LogOut;