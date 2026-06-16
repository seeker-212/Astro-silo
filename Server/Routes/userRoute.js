import express from "express";
import {
  loginUser,
  registerUser,
  adminLogin,
  getAllUsers,
  deleteUsers,
  getUserById,
  getUserProfile,

} from "../Controllers/userController.js";
import adminAuth from "../Middlewares/adminAuth.js";
import authUser from "../Middlewares/auth.js";

const userRouter = express.Router();

//Users Features
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/profile", authUser, getUserProfile);

// Admin features
userRouter.post("/admin", adminLogin);
userRouter.get('/customers', adminAuth, getAllUsers)
userRouter.route('/:id')
.delete( adminAuth, deleteUsers)
.get(adminAuth, getUserById)



export default userRouter;