import React from "react";

import { Link } from "react-router-dom";
import error from "./assets/error-404.png";

const Error = () => {
  const backgroundStyle = {
    background: "linear-gradient(180deg, #FFFFFF 0%, #F5F7FA 100%)",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-8"
      style={backgroundStyle}
    >
      <div className="flex flex-col items-center text-center max-w-lg w-full">
        <div className="mb-10 w-full max-w-xs sm:max-w-sm lg:max-w-md">
          <img
            src={error}
            alt="404 Page Not Found Illustration"
            className="w-full h-auto object-contain"
            onError={(e) => {
              e.target.onerror = null;
            }}
          />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-2">
          Oops, page not found!
        </h1>
        <p className="text-gray-500 text-md sm:text-lg mb-8">
          The page you are looking for is not available.
        </p>

        {/* <Link to="/apps">
          <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105">
            <Home className="w-5 h-5" />
            <span>Go Back!</span>
          </button>
        </Link> */}

        <div className="mt-12 space-y-2">
          <div className="w-10 h-0.5 bg-gray-300 mx-auto"></div>
        </div>
      </div>
    </div>
  );
};

export default Error;
