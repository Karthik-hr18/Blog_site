import User from "../model/userModel.js";
import Authuser from "../model/Authuser.js";
import Blog from "../model/Blogs.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists." });
    }
    const savedData = await newUser.save();
    // res.status(200).json(savedData);
    res.status(200).json({ message: "User created successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();
    if (!userData || userData.length === 0) {
      return res.status(404).json({ message: "User data not found." });
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json(userExist);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      return res.status(404).json({ message: "User not found." });
    }
    const updatedData = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    // res.status(200).json(updatedData);
    res.status(200).json({ message: "User Updated successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      return res.status(404).json({ message: "User not found." });
    }
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const UserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExist = await Authuser.findOne({ email });
    if (!userExist) {
      return res.status(400).json({ message: "user does not exist" });
    }
    const isMatch = await bcrypt.compare(password, userExist.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign({ userId: userExist._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.status(200).json({ message: "user logged in", token });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const UserRegister = async (req, res) => {
  try {
    const { email, password, confirm_password } = req.body;
    if (password !== confirm_password) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const userExist = await Authuser.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "user already exist" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new Authuser({ email, password: hashedPassword });
    const savedUser = await newUser.save();
    const token = jwt.sign({ userId: savedUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.status(200).json({ message: "User registered successfully.", token });

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};



/* CREATE BLOG */
export const createBlog = async (req, res) => {
  try {
    // ✅ minimal addition
    if (req.file) {
      req.body.image = req.file.filename;
    }

    const newUser = new Blog(req.body);
    await newUser.save();

    res.status(200).json({ message: "Blog created successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

/* GET ALL BLOGS */
export const getAllBlogs = async (req, res) => {
  try {
    const blogData = await Blog.find().sort({ createdAt: -1 }); // optional sort
    if (!blogData || blogData.length === 0) {
      return res.status(404).json({ message: "Blog data not found." });
    }
    res.status(200).json(blogData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

/* GET BLOG BY ID */
export const getBlogById = async (req, res) => {
  try {
    const id = req.params.id;
    const blogExist = await Blog.findById(id);
    if (!blogExist) {
      return res.status(404).json({ message: "Blog not found." });
    }
    res.status(200).json(blogExist);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

/* UPDATE BLOG */
export const blogUpdate = async (req, res) => {
  try {
    const id = req.params.id;
    const blogExist = await Blog.findById(id);

    if (!blogExist) {
      return res.status(404).json({ message: "Blog not found." });
    }

    // ✅ minimal addition
    if (req.file) {
      req.body.image = req.file.filename;
    }

    await Blog.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json({ message: "Blog Updated successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

/* DELETE BLOG */
export const deleteBlog = async (req, res) => {
  try {
    const id = req.params.id;
    const blogExist = await Blog.findById(id);

    if (!blogExist) {
      return res.status(404).json({ message: "Blog not found." });
    }

    await Blog.findByIdAndDelete(id);
    res.status(200).json({ message: "Blog deleted successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
