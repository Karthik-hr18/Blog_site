import React, { useEffect, useState } from "react";
import "./updateBlog.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";

const UpdateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    name: "",
    author: "",
    description: "",
    date: "",
    image: null,
    oldImage: "",
  });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(
          `/blog/${id}`
        );

        setBlog({
          name: res.data.name,
          author: res.data.author,
          description: res.data.description,
          date: res.data.date?.split("T")[0],
          image: null,
          oldImage: res.data.image,
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchBlog();
  }, [id]);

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

    if (blog.image) {
      formData.append("image", blog.image);
    }

    try {
      const res = await api.put(
        `/update/blog/${id}`,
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
      toast.error("Update failed");
    }
  };

  return (
    <div className="addBlogContainer">
      <Link to="/blogs" className="btn btn-secondary backBtn">
        ← Back
      </Link>

      <form className="addBlogForm" onSubmit={submitForm}>
        <h3>Update Blog</h3>

        <div className="inputGroup">
          <label>Blog Title</label>
          <input
            type="text"
            name="name"
            value={blog.name}
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <label>Author</label>
          <input
            type="text"
            name="author"
            value={blog.author}
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <label>Description</label>
          <textarea
            name="description"
            rows="4"
            value={blog.description}
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={blog.date}
            onChange={inputHandler}
            required
          />
        </div>

        {/* Current Image */}
        <div className="inputGroup">
          <label>Current Image</label>
          <img
            src={`http://localhost:8000/uploads/${blog.oldImage}`}
            alt="Current"
            className="previewImage"
          />
        </div>

        {/* New Image */}
        <div className="inputGroup">
          <label>Change Image (optional)</label>
          <input type="file" accept="image/*" onChange={imageHandler} />
        </div>

        <button type="submit" className="btn btn-primary submitBtn">
          Update Blog
        </button>
      </form>
    </div>
  );
};

export default UpdateBlog;
