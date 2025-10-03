import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../api/axiosInstance";

export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const res = await api.get("/tasks/get");
  return res.data.data;
});

export const createTask = createAsyncThunk("tasks/create", async (data: { title: string; description?: string; status?: string }) => {
  const res = await api.post("/tasks/create", data);
  return res.data.data;
});

export const updateTask = createAsyncThunk("tasks/update", async ({ id, data }: { id: string; data: any }) => {
  const res = await api.put(`/tasks/update/${id}`, data);
  return res.data.data;
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id: string) => {
  await api.delete(`/tasks/delete/${id}`);
  return id;
});
