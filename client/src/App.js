import "./App.css";
import AddUser from "./adduser/AddUser";
import User from "./getuser/User";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Update from "./updateuser/Update";
import Login from "./userLogin/Login";
import Register from "./userRegister/Register";
import AddBlog from "./addBlog/blog";
import Blog from "./getBlogs/blogs";
import UpdateBlog from "./updateBlog/updateBlog";
import ShowBlog from "./showBlog/showBlog";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function App() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <User />
        </ProtectedRoute>
      ),
    },
    {
      path: "/add",
      element: (
        <ProtectedRoute>
          <AddUser />
        </ProtectedRoute>
      ),
    },
    {
      path: "/update/:id",
      element: (
        <ProtectedRoute>
          <Update />
        </ProtectedRoute>
      ),
    },
    {
      path: "/UserRegister",
      element: (
        <PublicRoute>
          <Register />
        </PublicRoute>
      ),
    },
    {
      path: "/UserLogin",
      element: (
        <PublicRoute>
          <Login />
        </PublicRoute>
      ),
    },
    {
      path: "/blogs",
      element: (
        <ProtectedRoute>
          <Blog />
        </ProtectedRoute>
      ),
    },
    {
      path: "/blog/:id",
      element: (
        <ProtectedRoute>
          <UpdateBlog />
        </ProtectedRoute>
      ),
    },
    {
      path: "/blog",
      element: (
        <ProtectedRoute>
          <AddBlog />
        </ProtectedRoute>
      ),
    },
    {
      path: "/blog/show/:id",
      element: (
        <ProtectedRoute>
          <ShowBlog />
        </ProtectedRoute>
      ),
    },
  ]);
  return (
    <div className="App">
      <RouterProvider router={route}></RouterProvider>
    </div>
  );
}

export default App;
