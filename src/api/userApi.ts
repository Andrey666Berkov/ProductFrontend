import axios from "axios";
import {
  UserJwtResponse,
  Envelope,
  User,
  JwtResponse,
  Authentication,
} from "../Components/types";

const urlUsers1 = "http://localhost:5094/api/";

const userApi = axios.create({
  baseURL: urlUsers1,
  headers: {
    Authorization: "Bearer " + {},
  },
});

export const getAllUsersApi = async () => {
  const res = await userApi.get<User[]>(`/users`);

  return res;
};

export const getUserApi = async (email: string, password: string) => {
  const res = await userApi.get<User>(`/users`, {
    params: {
      email,
      password,
    },
  });
  return res;
};

export const getRegisterUser=async (auth:Authentication)=>{
console.log(auth);
  const res=await userApi.post(`/users/registration`,auth)
console.log(res);
return res
}

export const addUserApi = async (user: User) => {  
  const res = await userApi.post<User[]>(`/users/login`, user, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res;
};

export const loginApi = async (email: string, password: string) => {
  const res = await userApi.post<Envelope<UserJwtResponse>>(
    `/users/login`,
    {
      email,
      password,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return res;
};

export const newJwtApi = async (refreshToken: string) => {
  const res = await userApi.post<Envelope<JwtResponse>>(
    `/users/newjwt`,
    refreshToken,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  console.log(res);

  return res;
};
