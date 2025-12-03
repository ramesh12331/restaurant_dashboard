import React, { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import Login from "./forms/Login";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { toast } from "react-toastify";


const NavBar = () => {
  // ✔ Check login status
  const [showFirmTitle, setShowFirmTitle] = useState(true);
  const isLoggedIn = !!localStorage.getItem("loginToken");
  // const firmName = localStorage.getItem('firmName');
  const [firmName, setFirmName] = useState(localStorage.getItem("firmName"));
// ************
  const protectedNavigate = (path) => {
  const token = localStorage.getItem("loginToken");

  if (!token) {
    navigate("/login");
    return;
  }

  navigate(path);
};
// *************

  const navigate = useNavigate();

  
const logOutHandler = () => {
  if (confirm("Are you sure want to logout!!!")) {
    localStorage.removeItem("loginToken");
    localStorage.removeItem("firmId");
    localStorage.removeItem("firmName");

    setFirmName(null);       
    setShowFirmTitle(true);   
    navigate('/login');
  }
};

 

  useEffect(() => {
  if (firmName) {
    setShowFirmTitle(false);
  } else {
    setShowFirmTitle(true);
  }
}, [firmName]);


  return (
    <>
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          {/* Navbar */}
          <nav className="navbar flex justify-between w-full bg-cyan-900 ">
            <div className="flex items-center text-white">
              <label
                htmlFor="my-drawer-4"
                aria-label="open sidebar"
                className="btn btn-square btn-ghost"
              >
                {/* Sidebar toggle icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                  className="my-1.5 inline-block size-4"
                >
                  <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                  <path d="M9 4v16"></path>
                  <path d="M14 10l2 2l-2 2"></path>
                </svg>
              </label>
              <div className="">
                <a className="font-bold text-xl">Vendor DashBoard</a>
              </div>
            </div>
            <div>
                <h1 className="text-center text-white"><span className="font-bold text-xl">Firm Name</span> : <span className="font-bold text-xl">{firmName}</span></h1>
              </div>
           
            <div className="flex gap-3 items-center text-white">

  {/* If NOT logged in → show Login / Register */}
  {!isLoggedIn && (
    <>
      <Link to="/login">Login / </Link>
      <Link to="/register">Register</Link>
    </>
  )}

  {/* If logged in → show Profile + Logout */}
  {isLoggedIn && (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle avatar"
      >
        <div className="w-10 rounded-full">
          <img
            alt="User"
            src="https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg"
          />
        </div>
      </div>

      <ul
        tabIndex={1}
        className="menu menu-sm dropdown-content  text-gray-900 rounded-box z-1 mt-3  p-2 shadow"
      >
       
        <li><a onClick={logOutHandler} className="font-bold btn btn-secondary">Logout</a></li>
      </ul>
    </div>
  )}

</div>

          </nav>
          {/* Page content here */}
          <div className="p-4">
            <Outlet />
          </div>
        </div>

        <div className="drawer-side is-drawer-close:overflow-visible">
          <label
            htmlFor="my-drawer-4"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <div className="flex min-h-full flex-col items-start bg-cyan-950 text-white is-drawer-close:w-14 is-drawer-open:w-64 shadow/100">
            {/* Sidebar content here */}
            <ul className="menu w-full grow">
              {/* List item */}

              {showFirmTitle ? <li>
                <button
                  onClick={() => protectedNavigate("/add-firm")}
                 
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="Add Firm"
                >
                  {/* Home icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                    className="my-1.5 inline-block size-4"
                  >
                    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  </svg>
                  <span className="is-drawer-close:hidden">Add Firm</span>
                </button>
              </li> : " "}
              

              {/* List item */}
              <li>
                <button
                onClick={()=>protectedNavigate("/add-product")}
                 
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="Add Product"
                >
                  {/* Settings icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                    className="my-1.5 inline-block size-4"
                  >
                    <path d="M20 7h-9"></path>
                    <path d="M14 17H5"></path>
                    <circle cx="17" cy="17" r="3"></circle>
                    <circle cx="7" cy="7" r="3"></circle>
                  </svg>
                  <span className="is-drawer-close:hidden">Add Product</span>
                </button>
              </li>
               <li>
                <button onClick={()=>protectedNavigate("/all-products")}
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="All Products"
                >
                  {/* Settings icon */}
                 <PiShoppingCartSimpleFill />

                  <span className="is-drawer-close:hidden">All Products</span>
                </button>
              </li>
               <li>
                <button
                  className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="User Details"
                >
                  {/* Settings icon */}
                 
                  <FaUser />
                  <span className="is-drawer-close:hidden">User Details</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
