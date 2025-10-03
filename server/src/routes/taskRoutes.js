import express from "express";
import { createTask, deleteTask, getTasks, updateTask } from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateCreateTask, validateUpdateTask } from "../validators/taskValidators.js";

const taskRouter = express.Router()

taskRouter.post('/create', protect, validateCreateTask, createTask)
taskRouter.get('/get', protect, getTasks)
taskRouter.put('/update/:id',protect, validateUpdateTask, updateTask)
taskRouter.delete('/delete/:id', protect, deleteTask)

export default taskRouter