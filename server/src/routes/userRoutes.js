import express from "express";
import { validateLogin, validateRegister } from "../middleware/validateMiddleware.js";
import { getProfile, loginUser, logoutUser, registerUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const userRouter = express.Router();

userRouter.post('/register', validateRegister, registerUser);
userRouter.post('/login', validateLogin, loginUser);
userRouter.get('/profile', protect, getProfile)
userRouter.post('/logout', logoutUser)

export default userRouter