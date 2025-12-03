import React, { useState } from "react";
import { API_URI } from "../../data/ApiPath";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [email,setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  

 

  const loginHandler = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch(`${API_URI}/vendor/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      // alert("Login Success");
      toast.success("Form Submitted Successfully");
      // Save token immediately
      localStorage.setItem("loginToken", data.token);

      // Fetch vendor details
      const vendorId = data.vendorId;
      const vendorResponse = await fetch(`${API_URI}/vendor/single-vendor/${vendorId}`);
      const vendorData = await vendorResponse.json();

      if (vendorResponse.ok) {
        const vendorFirmId = vendorData.vendorFirmId;
        const vendorFirmName = vendorData?.vendor?.firm[0]?.firmName;

        // Save firm details *before* navigating
        localStorage.setItem("firmId", vendorFirmId);
        localStorage.setItem("firmName", vendorFirmName);

        console.log("Firm Name Saved:", vendorFirmName);
      }

      // Clear fields
      setEmail("");
      setPassword("");

      // Navigate AFTER saving everything
      navigate("/home");
    }

  } catch (error) {
    // alert("login fail");
    // toast.error("Please register before login");
    console.log(error);
  }
};

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-200 w-96 shadow-lg/20 py-5">
        <form onSubmit={loginHandler} className="card-body">
          <h2 className="text-2xl font-bold text-center text-amber-900">Vendor Login</h2>
          <label className="fieldset">
            <span className="">Email</span>
            <input
              type="text"
              name="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="input input-neutral"
              placeholder="Email"
              required
            />
          </label>
          <label className="fieldset">
            <span className="">Password</span>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="input input-neutral"
              placeholder="Password"
              required
            />
          </label>
          <div className="card-actions justify-center">
            <button type="submit" className="btn btn-primary">Submit</button>
          </div>
          <p className="text-red-500 text-center">Please <span><Link to="/register" className="font-bold text-red-900">Register</Link></span> before Login!!!</p>
        </form>
      </div>
    </div>
  );
};

export default Login;
