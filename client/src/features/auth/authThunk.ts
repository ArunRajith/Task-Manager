import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../api/axiosInstance";

export const registerUser = createAsyncThunk("auth/register", async (data: any) => {
  const res = await api.post("/user/register", data);
  return res.data.user;
});

export const loginUser = createAsyncThunk("auth/login", async (data: any) => {
  const res = await api.post("/user/login", data);
  return res.data.user;
});

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await api.post("/user/logout");
});

export const getProfile = createAsyncThunk("auth/profile", async () => {
  const res = await api.get("/user/profile");
  return res.data.user;
});
