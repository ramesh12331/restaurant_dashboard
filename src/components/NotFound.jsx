import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center  p-6">
      <div className="text-center">
        
        {/* 404 Number */}
        <h1 className="text-8xl font-bold text-red-200">404</h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold mt-4 text-base-content">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-2 text-base-content/70">
          Sorry! The page you are looking for doesn't exist or was moved.
        </p>

        {/* Button */}
        <Link to="/">
          <button className="btn btn-secondary mt-6">
            ⬅ Go Back Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
