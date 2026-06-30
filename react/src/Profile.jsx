import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaTasks,FaUser,FaSignOutAlt } from 'react-icons/fa'
import toast from 'react-hot-toast';
import './App.css';

const Profile = () => {
    const API = import.meta.env.VITE_API_URL;
    const [userData,setUserData] = useState({});
    const navigate = useNavigate();
    
    useEffect(()=>{
        fetchData();
    },[]);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/Login");
        toast.success("Logout Successful")
    };

    const fetchData = async() =>{
        const headers = {
            Authorization: localStorage.getItem("token"),
        };
        try{
            const res = await axios.get(`${API}/profile`,{headers});
            setUserData(res.data);
        }
        catch (error){
            toast.error("Something went wrong");
            console.log(error);
        }
    }
  return (
    <div className="profile-container">
    <div className="profile-card">
      <div className="profile-avatar"><FaUser/></div>

      <div className="profile-header">
      <h1>Profile</h1>
      <h3>👋 Welcome, {userData.name}</h3>
      </div>

      <div className="profile-info">

        <div className="info-item">
          <span>Name</span>
          <h3>{userData.name}</h3>
        </div>

         <div className="info-item">
          <span>Email</span>
          <h3>{userData.email}</h3>
        </div>

         <div className="info-item">
          <span>User ID</span>
          <h3>{userData.id}</h3>
        </div>
      </div>

      <div className="profile-buttons">
        <button className="auth-btn" onClick={() => navigate("/Tasks")}><FaTasks /> Back to Tasks</button>
        <button className="logout-btn" onClick={logout}><FaSignOutAlt /> Logout</button>
      </div>

    </div>

  </div>
  )
}

export default Profile