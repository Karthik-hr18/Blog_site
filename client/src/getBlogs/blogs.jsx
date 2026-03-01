import React, { useEffect, useState } from "react";
import "./blogs.css";
import api from "../api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get("/blogs");
        setBlogs(res.data);
      } catch (error) {
        console.log("Error fetching blogs", error);
      }
    };
    fetchBlogs();
  }, []);

  const deleteBlog = async (id) => {
    try {
      const res = await api.delete(
        `/delete/blog/${id}`
      );
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      toast.success(res.data.message, { position: "top-right" });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-inner">
          <h1 className="navbar-title"><i className="fa-solid fa-newspaper" style={{ marginRight: "8px" }}></i>Articles</h1>

          <div className="navbar-actions">
            <Link to="/" className="nav-btn primary">Users</Link>
            <Link to="/blog" className="nav-btn primary">Add Blog</Link>
            {localStorage.getItem("token") ? (
              <button
                className="nav-btn"
                style={{ background: "none", border: "1px solid #dc3545", color: "#dc3545", cursor: "pointer" }}
                onClick={() => { localStorage.removeItem("token"); window.location.href = "/UserLogin"; }}
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/UserLogin" className="nav-btn">Login</Link>
                <Link to="/UserRegister" className="nav-btn">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="blog-container">

        {/* Blog cards */}
        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog._id}>
              {/* Image */}
              <img
                src={`http://localhost:8000/uploads/${blog.image}`}
                alt={blog.name}
                className="blog-image"
              />

              {/* Content */}
              <div className="blog-content">
                <h2 className="blog-title">{blog.name}</h2>

                <div className="blog-meta">
                  <span>By {blog.author}</span>
                  <span>
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>

                <p className="blog-description">
                  {blog.description.length > 120
                    ? blog.description.slice(0, 120) + "..."
                    : blog.description}
                </p>

                <div className="blog-actions  d-flex gap-2">
                  <Link to={`/blog/show/${blog._id}`} className="btn btn-info">
                    <i className="fa-solid fa-pen-to-square" style={{ marginRight: "8px" }}></i>
                    View</Link>
                  <Link to={`/Blog/${blog._id}`} className="btn btn-info">
                    <i className="fa-solid fa-pen-to-square" style={{ marginRight: "8px" }}></i>
                    Edit
                  </Link>

                  <Link type="button"
                    onClick={() => deleteBlog(blog._id)}
                    className="btn btn-danger"
                  >
                    <i className="fa-solid fa-trash" style={{ marginRight: "8px" }}></i>
                    Delete
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
