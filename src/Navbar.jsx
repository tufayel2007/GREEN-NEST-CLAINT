import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logoIMG from "./assets/logo.jpg";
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

  // Navigation links
  const links = (
    <>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/profile">Profile</Link>
      </li>
      <li>
        <Link to="/plants">Plants</Link>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start flex items-center gap-2">
        <img
          className="w-8 h-8 rounded-full object-cover"
          src={logoIMG}
          alt="Logo"
        />
        <span className="btn btn-ghost normal-case text-xl">GreenNest</span>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end flex items-center gap-2">
        {!user && (
          <Link to="/register" className="btn btn-primary">
            Register
          </Link>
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

            <button onClick={handleLogout} className="btn btn-error">
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
