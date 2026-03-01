import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/UserLogin");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/blogs" className="nav-logo">
          MyBlog
        </Link>

        {/* Links */}
        <ul className="nav-links">
          <li>
            <Link
              to="/blogs"
              className={location.pathname === "/blogs" ? "active" : ""}
            >
              Blogs
            </Link>
          </li>

          <li>
            <Link
              to="/add"
              className={location.pathname === "/add" ? "active" : ""}
            >
              Add Blog
            </Link>
          </li>

          {isLoggedIn ? (
            <li>
              <button onClick={handleLogout} className="nav-logout-btn">
                Logout
              </button>
            </li>
          ) : (
            <>
              <li>
                <Link
                  to="/UserLogin"
                  className={location.pathname === "/UserLogin" ? "active" : ""}
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/UserRegister"
                  className={
                    location.pathname === "/UserRegister" ? "active" : ""
                  }
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
