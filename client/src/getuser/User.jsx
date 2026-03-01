import React, { useEffect, useState } from "react";
import "./user.css";
import api from "../api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const User = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/users");
        setUsers(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const deleteUser = async (userId) => {
    await api
      .delete(`/delete/user/${userId}`)
      .then((response) => {
        setUsers((prevUser) => prevUser.filter((user) => user._id !== userId));
        toast.success(response.data.message, { position: "top-right" });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-inner">
          <h1 className="navbar-title"><i className="fa-solid fa-user" style={{ marginRight: "8px" }}></i>Users</h1>

          <div className="navbar-actions">
            <Link to="/blogs" className="nav-btn primary">Blogs</Link>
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

      <div className="userTable">
        <div className="buttons-row">
          <Link to="/add" type="button" className="btn btn-primary">
            Add User <i class="fa-solid fa-user-plus"></i>
          </Link>


        </div>


        <table className="table table-bordered">
          <thead>
            <tr>
              <th scope="col">S.No.</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Address</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email} </td>
                  <td>{user.address}</td>
                  <td className="actionButtons">
                    <Link
                      to={`/update/` + user._id}
                      type="button"
                      class="btn btn-info"
                    >
                      <i class="fa-solid fa-pen-to-square"></i>
                    </Link>

                    <button
                      onClick={() => deleteUser(user._id)}
                      type="button"
                      class="btn btn-danger"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default User;
