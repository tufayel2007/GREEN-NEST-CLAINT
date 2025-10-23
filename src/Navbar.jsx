import React from "react";

import { NavLink, useNavigate } from "react-router-dom";
import logoIMG from "./assets/image.png";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) setUser(loggedInUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    navigate("/register");
  };

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "active bg-primary text-primary-content hover:bg-primary/90"
              : "hover:bg-gray-100"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive
              ? "active bg-primary text-primary-content hover:bg-primary/90"
              : "hover:bg-gray-100"
          }
        >
          Profile
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/plants"
          className={({ isActive }) =>
            isActive
              ? "active bg-primary text-primary-content hover:bg-primary/90"
              : "hover:bg-gray-100"
          }
        >
          Plants
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {/* Links rendered in mobile menu */}
            {links}
          </ul>
        </div>

        {/* --- LOGO/BRAND (Always Visible) --- */}
        <div className="flex items-center gap-2 ml-2">
          <img
            className="w-8 h-8 rounded-full object-cover"
            src={logoIMG}
            alt="Logo"
          />
          <span className="btn btn-ghost normal-case text-xl hidden md:inline-flex">
            GreenNest
          </span>
          <span className="btn btn-ghost normal-case text-lg md:hidden">
            GN
          </span>
        </div>
      </div>

      {/* 2. Desktop Menu / Navbar Center (Hidden on small screens) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      {/* 3. User Controls / Navbar End */}
      <div className="navbar-end flex items-center gap-2">
        {!user && (
          <NavLink to="/register" className="btn btn-primary btn-sm sm:btn-md">
            Register
          </NavLink>
        )}

        {user && (
          <>
            {user.photoURL ? (
              <img
                className="w-8 h-8 rounded-full object-cover"
                src={user.photoURL}
                alt={user.fullName}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = logoIMG;
                }}
              />
            ) : (
              <FaUserCircle size={32} className="text-gray-400" />
            )}

            <span className="font-medium text-gray-700 hidden sm:inline">
              {user.fullName}
            </span>

            <button
              onClick={handleLogout}
              className="btn btn-error btn-sm sm:btn-md"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
