import React, { useState } from 'react'
import { API_URI } from '../../data/ApiPath';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
  const [userName, setUserName] = useState("");
  const [email,setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async(e) =>{
    e.preventDefault();
    try {
      const response = await fetch(`${API_URI}/vendor/register`,{method : 'POST',headers : {'Content-Type': 'application/json'},body: JSON.stringify({ userName, email, password })} );
       const data = await response.json();
      if (response.ok) {
        console.log(data);
        setUserName("");
        setEmail("");
        setPassword("");
        // alert("Vendor registered successfully");
        toast.success("Vendor registered successfully");
        // showLoginHandler();
        return  navigate("/login")
      } else {
        setError(data.error);
        // alert("Registration Failed, Contact Admin")
        toast.success("Registration Failed, Contact Admin");
      }
    } catch (error) {
      console.error("Registration failed", error);
      // alert("Registration failed");
      toast.success("Registration failed");
    }
  }
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-200 w-96 shadow-lg/20 py-5">
        <form onSubmit={handleSubmit} className="card-body">
          <h2 className="text-2xl font-bold text-center text-amber-900">Vendor Register</h2>
           <label className="fieldset">
            <span className="">User Name</span>
            <input
              type="text"
              name = "username"
              value={userName}
              onChange={(e)=>setUserName(e.target.value)}
              className="input input-neutral"
              placeholder="User Name"
              required
            />
          </label>
          <label className="fieldset">
            <span className="">Email</span>
            <input
              type="text"
              name = "email"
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
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="input input-neutral"
              placeholder="Password"
              required
            />
          </label>
          <div className="card-actions justify-center">
            <button type='submit' className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register
