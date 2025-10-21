import React from "react";
import logoIMG from "./assets/logo.jpg";
const Navbar = () => {
  // Navigation লিংকগুলো JSX <li> এর মাধ্যমে বানানো
  const links = (
    <>
      <li>
        <a href="/">Home</a>
      </li>
      <li>
        <a href="/plants">Plants</a>
      </li>
      <li>
        <a href="/profile">My Profile</a>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      {/* Navbar Start */}
      <div className="navbar-start">
        {/* Dropdown for Mobile View */}
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            {/* Hamburger Icon */}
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {links}
          </ul>
        </div>
        {/* Logo */}
        <div className="flex justify-between items-center">
          <img className="w-8 h-8" src={logoIMG} alt="Logo" />
          <a className="btn btn-ghost normal-case text-xl">GreenNest</a>
        </div>
      </div>

      {/* Navbar Center (Visible on Desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end">
        <a className="btn">Login</a>
      </div>
    </div>
  );
};

export default Navbar;
