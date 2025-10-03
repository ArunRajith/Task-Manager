import { createSlice } from "@reduxjs/toolkit";
import { createTask, deleteTask, fetchTasks, updateTask } from "./tasksThunk";

interface Task {
    _id: string;
    title: string;
    description?: string;
    status: string
}

interface TaskState {
    tasks: Task[];
    loading: boolean;
    error: string | null;
}

const initialState: TaskState = { tasks: [], loading: false, error: null }

const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTasks.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTasks.fulfilled, (state, action) => {
                state.loading = false
                state.tasks = action.payload
            })
            .addCase(fetchTasks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch tasks";
            })
            .addCase(createTask.pending, (state)=>{
                state.loading = true;
            })
            .addCase(createTask.fulfilled, (state,action)=>{
                state.loading=false;
                state.tasks.push(action.payload)
            })
            .addCase(createTask.rejected, (state,action)=>{
                state.loading=false
                state.error=action.error.message || "Failed to  tasks"
            })
            .addCase(updateTask.fulfilled, (state, action) => {
                const index = state.tasks.findIndex(t => t._id === action.payload._id);
                if (index !== -1) state.tasks[index] = action.payload;
            })
            .addCase(deleteTask.fulfilled, (state, action) => {
                state.tasks = state.tasks.filter(t => t._id !== action.payload);
            });
    }
})

export default taskSlice.reducer