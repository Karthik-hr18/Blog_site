
# 🚀 MERN Stack Blog Application

A full-stack web application built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.
This project demonstrates authentication using JWT and full CRUD functionality through a blog and user management system.

---

## 📌 Features

### 🔐 Authentication

* User Registration
* User Login
* JWT (JSON Web Token) based authentication
* Protected Routes
* Secure password handling

### 📝 Blog Management

* Create Blog Posts
* Read Blog Posts
* Update Blog Posts
* Delete Blog Posts
* Auth-protected blog operations

### 👤 User Data Management

* Create User Data
* Fetch User Data
* Update User Information
* Delete User Data
* Demonstrates full CRUD operations using MERN stack

---

## 🛠 Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Authentication:** JWT

---

## 📂 Project Structure

```
MERN_STACK/
│
├── client/          # React Frontend
│
├── server/          # Node + Express Backend
│
├── models/          # MongoDB Models
│
├── routes/          # API Routes
│
└── controllers/     # Business Logic
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Karthik-hr18/Blog_site.git
cd MERN_STACK
```

---

### 2️⃣ Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

---

### 3️⃣ Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm start
```

Frontend will run on:

```
http://localhost:3000
```

Backend runs on:

```
http://localhost:5000
```

---

## 🔑 API Endpoints (Sample)

### Auth Routes

* `POST /api/register` → Register user
* `POST /api/login` → Login user

### Blog Routes

* `GET /api/blogs` → Get all blogs
* `POST /api/blogs` → Create blog (Protected)
* `PUT /api/blogs/:id` → Update blog (Protected)
* `DELETE /api/blogs/:id` → Delete blog (Protected)

---

## 🧠 What This Project Demonstrates

* Full MERN Stack Architecture
* RESTful API Design
* JWT Authentication Flow
* MongoDB Data Modeling
* React State Management
* CRUD Operations
* Client-Server Integration

---

## 🚀 Future Improvements

* Add role-based authorization
* Add image upload for blogs
* Improve UI/UX design
* Add pagination
* Add comments system

---

## 🤝 Contributing

Contributions are welcome!
Fork the repository and submit a pull request.

---

## 📜 License

This project is open-source and available under the MIT License.

---

