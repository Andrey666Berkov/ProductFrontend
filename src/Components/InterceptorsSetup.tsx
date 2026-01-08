import { useEffect } from 'react';
import { productApi } from '../api/productApi';
import { useAppSelector } from '../Store/Hook';


export const InterceptorsSetup = () => {
    const jwtToken = useAppSelector((state) => state.usersState.jwtToken);

    useEffect(() => {
        const requestInterceptor = productApi.interceptors.request.use((config) => {
            console.log("AAA");
            if (jwtToken) {
                console.log("AAA");
                config.headers.Authorization = `Bearer ${jwtToken}`;
            }
            return config;
        }, (error) => {
            return Promise.reject(error);
        });

        const responseInterceptor = productApi.interceptors.response.use(
            (res) => res,
            (err) => {
                if (err.response?.status === 401) {
                    console.log('Unauthorized');
                }
                return Promise.reject(err);
            }
        );

        return () => {
            productApi.interceptors.request.eject(requestInterceptor);
            productApi.interceptors.response.eject(responseInterceptor);
        };
    }, [jwtToken]);

    return null; // Этот компонент ничего не рендерит
};