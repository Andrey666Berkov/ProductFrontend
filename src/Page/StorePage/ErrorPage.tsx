import { useLocation } from "react-router";


const ErrorPage = () => {
    const { message } = useLocation().state

    return (
        <div className=" flex flex-col gap-3
         items-center justify-between w-full h-full ">
            <h2>{message}</h2>

        </div>
    );

}

export default ErrorPage;