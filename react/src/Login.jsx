import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './App.css'

const Login = () => {
    const API = import.meta.env.VITE_API_URL;
    const [inputEmail,setInputEmail] = useState("");
    const [inputPassword,setInputPassword] = useState("");
    const navigate = useNavigate();

    const loginBtn = async() =>{
    if (!inputEmail || !inputPassword) {
      return toast.error("Email and Password are required");
    }
    try{
      console.log("Sending request...");
      const res = await axios.post(`${API}/Login`,{
        email:inputEmail,
        password:inputPassword,
      })
       console.log("Response:", res.data);
      localStorage.setItem("token",res.data.token);
      toast.success("Login Successful");
      navigate("/Tasks")

    }catch(error){
      toast.error("Something went wrong");
      console.log(error);
    }
    setInputEmail("");
    setInputPassword("");
  }

  return (
    <div  className="auth-container">
      <div className="auth-card">

        <div className="auth-header">
        <h1>NexTask.</h1>
        <p>Welcome back! Login to continue.</p>
       </div>

        <div className="input-group">
        <label>Email</label>
        <input type="email" placeholder='Enter your email' required
        value={inputEmail} onChange={(e)=>setInputEmail(e.target.value)}/>
        </div>

        <div className="input-group">
        <label>Password</label>
        <input type="password" placeholder='Enter your password' required
        value={inputPassword} onChange={(e)=>setInputPassword(e.target.value)}/>
        </div>

        <button  className="auth-btn"  onClick={loginBtn}>🔐 Login</button>

        <p className="auth-link"> Don't have an account?
        <button className="register-btn" onClick={() => navigate("/Register")}>📝 Register</button>
        </p>
      
      </div>
    </div>
  )
}

export default Login