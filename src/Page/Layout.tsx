import { Outlet } from "react-router";
import Header from "./Header";
import { productApi } from "../api/productApi";
import { useAppDispatch, useAppSelector } from "../Store/Hook";
import axios from "axios";
import { useEffect } from "react";
import { giveNewJwt } from "../Store/UserReducer";


const Layout = () => {    
    
    const state = useAppSelector(state => state.usersState)
       
    const dispatch = useAppDispatch();
   
   
    useEffect(() => {       
        const requestInterceptor = productApi.interceptors.request.use(function (config) {

            config.headers.Authorization = "Bearer " + `${state.jwtToken?.toString()}`
            //console.log("Bearer " + `${state.jwtToken?.toString()}`);
            
            return config;

        }, function (error) {
            console.log("REQUEST ERROR ", error);
            return Promise.reject(error);
        });

        const responseInterceptor = productApi.interceptors.response.use(
            (res) => {
        //        console.log("rrrr");
                return res
                
                
            },
            (err) => {
                //  console.log("RESPONSE ", err);
                if (axios.isAxiosError(err)) {
                    if (err.status === 401) {
                        console.log("RESPONSE AXIOS-ERROR", err);
                        dispatch(giveNewJwt(state.refreshToken!));
                    }

                } else if (err instanceof Error) {
                    console.log("RESPONSE ERROR",err.message);
                }
                return Promise.reject(err);
            }
        );

        return () => {
            productApi.interceptors.request.eject(requestInterceptor);
            productApi.interceptors.response.eject(responseInterceptor);
        };
    }, [state.jwtToken, state.refreshToken, dispatch]
    )



    return (
        <div className=' flex flex-col  items-center gap-4 bg-red-200 min-h-screen mx-40 w-auto'>
            <header className='bg-amber-400 h-12 w-full text-center rounded-2xl shadow-2xl'>
                <Header />
            </header>

            <main className='flex flex-col items-center gap-2'>
                <Outlet />


            </main>

            <footer className=' mt-auto bg-amber-400 h-12 w-full text-center  '>
                <h2>Footer</h2>
            </footer>
        </div>
    );

}

export default Layout;