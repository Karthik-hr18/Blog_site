import React, { useEffect, useState } from "react";
import "./showBlog.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

const ShowBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(
          `/blog/${id}`
        );
        setBlog(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBlog();
  }, [id]);

  const deleteBlog = async () => {
    try {
      const res = await api.delete(
        `/delete/blog/${blog._id}`
      );

      toast.success(res.data.message, { position: "top-right" });
      navigate("/blogs");
    } catch (error) {
      console.log(error);
    }
  };

  if (!blog) {
    return <div className="loading">Loading article...</div>;
  }

  return (
    <div className="blog-page">
      {/* HERO IMAGE */}
      <div className="blog-hero">
        <img
          src={`http://localhost:8000/uploads/${blog.image}`}
          alt={blog.name}
        />
      </div>

      {/* CONTENT */}
      <div className="blog-wrapper">
        <Link to="/blogs" className="back-link">
          ← Back to Blogs
        </Link>

        <h1 className="blog-heading">{blog.name}</h1>

        <div className="blog-meta">
          <span>By {blog.author}</span>
          <span>
            {new Date(blog.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        <article className="blog-body">
          {blog.description}
        </article>

        {/* ACTIONS */}
        <div className="blog-actions d-flex gap-2">
          <Link
            to={`/Blog/${blog._id}`}
            className="btn btn-outline-primary btn-sm"
          >
            <i className="fa-solid fa-pen-to-square me-1"></i>
            Edit
          </Link>

          <button
            onClick={deleteBlog}
            className="btn btn-outline-danger btn-sm"
          >
            <i className="fa-solid fa-trash me-1"></i>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowBlog;
