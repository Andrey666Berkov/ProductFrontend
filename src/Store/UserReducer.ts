import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";
import {
  UserState,
  User,
  Authentication,
  UserJwtResponse,
  JwtResponse,
} from "../Components/types";
import {
  addUserApi,
  getAllUsersApi,
  getRegisterUser,
  getUserApi,
  loginApi,
  newJwtApi,
} from "../api/userApi";

/////////////////
const initialState: UserState = {
  user: null,
  users: [],
  auth: false,
  error: null,
  loader: null,
  jwtToken: null,
  refreshToken: null,
};
/////////////////getAllUsersDb
export const getAllUsersDb = createAsyncThunk<
  User[],
  undefined,
  { rejectValue: string }
>("users/getAllUsersDb", async function (_, { rejectWithValue }) {
  const response = await getAllUsersApi();

  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }
  return response.data;
});
/////////////////Login
export const LoginResponse = createAsyncThunk<
  UserJwtResponse,
  Authentication,
  { rejectValue: string }
>("users/getUserDb", async function ({ email, password }, { rejectWithValue }) {
  const response = await loginApi(email, password);

  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }
  console.log(response.data);

  return response.data.result;
});
/////////////////giveNewJwt
export const giveNewJwt = createAsyncThunk<
  JwtResponse,
  string,
  { rejectValue: string }
>("users/giveNewJwt", async function (refresh: string, { rejectWithValue }) {
  //console.log("AAAAA");

  const response = await newJwtApi(refresh);

  console.log(response);

  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }

  return response.data.result;
});
/////////////////AddUserDb
export const AddUserDb = createAsyncThunk<
  User,
  Authentication,
  { rejectValue: string }
>("users/AddUser", async function (ddd, { rejectWithValue }) {
  const user: User = {
    id: new Date().toISOString(),
    name: ddd.email,
    email: ddd.email,
    password: ddd.password,
  };

  const response = await addUserApi(user);

  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }
  return response.data;
});
/////////////////getUserOnEmail
export const getUserOnEmail = createAsyncThunk<
  User,
  Authentication,
  { rejectValue: string }
>("users/getUserOnEmail", async function (auth:Authentication, { rejectWithValue }) {
  console.log("bbbbb")
  const response = await getRegisterUser(auth);
  console.log(response);  
  if (response.status !== 200) {
    return rejectWithValue("Error server");
  }
  return response.data;
});

/////////////////
export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    LogOutUser: (state, action: PayloadAction<string>) => {
      if (state.user?.id === action.payload) {
        state.user = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(giveNewJwt.pending, (state: UserState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(giveNewJwt.fulfilled, (state: UserState, action) => {
      state.jwtToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.loader = null;
    });

    builder.addCase(giveNewJwt.rejected, (state: UserState) => {
      state.error = "error server";
      state.loader = null;
    });
    builder.addCase(getAllUsersDb.pending, (state: UserState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(getAllUsersDb.fulfilled, (state: UserState, action) => {
      state.users = action.payload;
      state.loader = null;
    });

    builder.addCase(getAllUsersDb.rejected, (state: UserState) => {
      state.error = "error server";
      state.loader = null;
    });

    builder.addCase(getUserOnEmail.pending, (state: UserState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(getUserOnEmail.fulfilled, (state: UserState, action) => {
      state.user = action.payload;
      state.loader = null;
    });

    builder.addCase(getUserOnEmail.rejected, (state: UserState) => {
      state.error = "error server";
      state.loader = null;
    });

    builder.addCase(LoginResponse.pending, (state: UserState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(LoginResponse.fulfilled, (state: UserState, action) => {
      console.log(action.payload);
      state.jwtToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.user = action.payload.user;
      state.loader = null;
    });

    builder.addCase(LoginResponse.rejected, (state: UserState) => {
      state.error = "error server";
      state.loader = null;
    });

    builder.addCase(AddUserDb.pending, (state: UserState) => {
      state.error = null;
      state.loader = "loading";
    });

    builder.addCase(AddUserDb.fulfilled, (state: UserState, action) => {
      state.user = action.payload;
      state.loader = null;
    });

    builder.addCase(AddUserDb.rejected, (state: UserState) => {
      state.error = "error server";
      state.loader = null;
    });
  },
});

export const { LogOutUser: logOutUser } = userSlice.actions;

export const selectCount = (state: RootState) => state.usersState;

export const UserSliceMy=(state:RootState)=>state.usersState

export default userSlice.reducer;
