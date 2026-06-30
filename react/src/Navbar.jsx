import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaHome,FaUserPlus,FaSignInAlt,FaTasks,FaUser} from 'react-icons/fa'
import './App.css'

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="nav-container">

      <div className="logo">
          <NavLink to="/Home" className="logo">NexTask.</NavLink>
      </div>

      <div className="nav-links">
          <NavLink to="/Home" className={({ isActive }) => (isActive ? "active" : "")}><FaHome /> Home</NavLink>
          <NavLink to="/Register" className={({ isActive }) => (isActive ? "active" : "")}><FaUserPlus /> Register</NavLink>
          <NavLink to="/Login" className={({ isActive }) => (isActive ? "active" : "")}> <FaSignInAlt /> Login</NavLink>
          <NavLink to="/Tasks" className={({ isActive }) => (isActive ? "active" : "")}><FaTasks /> Tasks</NavLink>
          <NavLink to="/Profile" className={({ isActive }) => (isActive ? "active" : "")}><FaUser /> Profile</NavLink>
      </div>

      </div>
    </nav> 
  )
}

export default Navbar