import express from "express";
import upload from "../middleware/upload.js";
import auth from "../middleware/auth.js";
import {
  blogUpdate,
  create,
  createBlog,
  deleteBlog,
  deleteUser,
  getAllBlogs,
  getAllUsers,
  getBlogById,
  getUserById,
  update,
  UserLogin,
  UserRegister,
} from "../controller/userController.js";

const route = express.Router();

// Public routes (no auth required)
route.post("/auth/Register", UserRegister);
route.post("/auth/Login", UserLogin);

// Protected routes (auth required)
route.post("/user", auth, create);
route.get("/users", auth, getAllUsers);
route.get("/user/:id", auth, getUserById);
route.put("/update/user/:id", auth, update);
route.delete("/delete/user/:id", auth, deleteUser);

route.post("/blog", auth, upload.single("image"), createBlog);
route.get("/blogs", auth, getAllBlogs);
route.get("/blog/:id", auth, getBlogById);
route.put("/update/blog/:id", auth, upload.single("image"), blogUpdate);
route.delete("/delete/blog/:id", auth, deleteBlog);

export default route;
