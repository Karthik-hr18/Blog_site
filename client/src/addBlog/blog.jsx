import React, { useState } from "react";
import "./blog.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

const AddBlog = () => {
  const [blog, setBlog] = useState({
    name: "",
    author: "",
    description: "",
    date: "",
    image: null,
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setBlog({ ...blog, [name]: value });
  };

  const imageHandler = (e) => {
    setBlog({ ...blog, image: e.target.files[0] });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", blog.name);
    formData.append("author", blog.author);
    formData.append("description", blog.description);
    formData.append("date", blog.date);
    formData.append("image", blog.image);

    try {
      const res = await api.post(
        "/blog",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success(res.data.message, { position: "top-right" });
      navigate("/blogs");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="addBlogContainer">
      <Link to="/blogs" className="btn btn-secondary backBtn">
        ← Back
      </Link>

      <form className="addBlogForm" onSubmit={submitForm}>
        <h3>Add New Blog</h3>

        <div className="inputGroup">
          <label>Blog Title</label>
          <input
            type="text"
            name="name"
            onChange={inputHandler}
            required
            placeholder="Enter blog title"
          />
        </div>

        <div className="inputGroup">
          <label>Author</label>
          <input
            type="text"
            name="author"
            onChange={inputHandler}
            required
            placeholder="Enter author name"
          />
        </div>

        <div className="inputGroup">
          <label>Description</label>
          <textarea
            name="description"
            rows="4"
            onChange={inputHandler}
            required
            placeholder="Write blog description"
          />
        </div>

        <div className="inputGroup">
          <label>Date</label>
          <input
            type="date"
            name="date"
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <label>Blog Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={imageHandler}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary submitBtn">
          Publish Blog
        </button>
      </form>
    </div>
  );
};

export default AddBlog;
