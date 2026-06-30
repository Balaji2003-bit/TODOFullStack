import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './App.css'

const Register = () => {
  const API = import.meta.env.VITE_API_URL;
  const [inputName,setInputName] = useState("");
  const [inputEmail,setInputEmail] = useState("");
  const [inputPassword,setInputPassword] = useState("");
  const navigate = useNavigate();

  const registerBtn = async() =>{
      if (!inputName || !inputEmail || !inputPassword) {
        return toast.error("All fields are required");
      }
    try{
      const res = await axios.post(`${API}/register`,{
        name:inputName,
        email:inputEmail,
        password:inputPassword,
      })
      toast.success("Registration Successful");
    }catch(error){
      toast.error("Something went wrong");
      console.log(error);
    }
    setInputName("");
    setInputEmail("");
    setInputPassword("");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-header">
        <h1>NexTask.</h1>
        <p>Create your account and start managing tasks.</p>
        </div>

      <div className="input-group">
      <label>Name</label>
      <input type="text" placeholder='Enter your Name' required
      value={inputName} onChange={(e)=> setInputName(e.target.value)}/>
      </div>

       <div className="input-group">
      <label>Email</label>
      <input type="email" placeholder='Enter your Email' required
      value={inputEmail} onChange={(e)=>setInputEmail(e.target.value)}/>
      </div>

      <div className="input-group">
      <label>Password</label>
      <input type="password" placeholder='Enter your Password' required
      value={inputPassword} onChange={(e)=>setInputPassword(e.target.value)}/>
      </div>

      <button className="auth-btn" onClick={registerBtn}>📝 Register</button>

      <p className="auth-link" >Already have an account?
        <button className="register-btn" onClick={() => navigate("/Login")}>🔐 Login</button></p>
        
      </div>
    </div>
  )
}

export default Register