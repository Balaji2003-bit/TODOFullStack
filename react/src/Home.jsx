import React from 'react'
import { useNavigate } from 'react-router-dom'
import {FaUserPlus,FaSignInAlt  } from 'react-icons/fa'
import './App.css'

const Home = () => {
  const navigate = useNavigate();
  return (
     <div className="home-container">

  {/* Hero Section */}
  <section className="hero">

    <div className="hero-content">
    <h1>NexTask.</h1>
    <h2>Your Smart Productivity Companion</h2>

    <p>
      Organize your tasks, manage deadlines,
      track progress, and boost productivity
      with our modern task management platform.
    </p>

    <div className="hero-buttons">
      <button
        className="auth-btn"
        onClick={() => navigate("/Register")}
      >
        <FaUserPlus /> Get Started
      </button>

      <button
        className="register-btn"
        onClick={() => navigate("/Login")}
      >
        <FaSignInAlt /> Login
      </button>
    </div>
    </div>

  </section>

  {/* Features */}
  <section className="features">

     <div className="section-title">
        <h2>Features</h2>
        <p>Everything you need to stay productive.</p>
      </div>

 <div className="feature-grid">

  <div className="feature-card">
      <h3>📋 Task Management</h3>
      <p>Create, edit and delete tasks easily.</p>
    </div>

    <div className="feature-card">
      <h3>📌 Pin Important Tasks</h3>
      <p>Keep important tasks at the top.</p>
    </div>

    <div className="feature-card">
      <h3>📅 Due Dates</h3>
      <p>Set deadlines and never miss work.</p>
    </div>

    <div className="feature-card">
      <h3>🔍 Search & Filters</h3>
      <p>Quickly find tasks by name or category.</p>
    </div>

    <div className="feature-card">
      <h3>📈 Progress Tracking</h3>
      <p>Track completed and pending tasks.</p>
    </div>

    <div className="feature-card">
      <h3>🌙 Dark Mode</h3>
      <p>Switch between light and dark themes.</p>
    </div>

    <div className="feature-card">
      <h3>🔐 Secure Authentication</h3>
      <p>JWT-based login and registration system.</p>
    </div>

    <div className="feature-card">
      <h3>🚨 Overdue Alerts</h3>
      <p>Never miss your important deadlines.</p>
    </div>

    <div className="feature-card">
      <h3>Analytics Dashboard</h3>
      <p>Visualize your productivity using charts.</p>
    </div>
    </div>

  </section>

  {/* About */}
  <section className="about-section">

    <div className="section-title">
      <h2>About NexTask.</h2>
      <p>Built for productivity and simplicity.</p>
    </div>

     <div className="about-content">
    <p>
      NexTask is a modern productivity platform built using
      MongoDB, Express.js, React.js and Node.js.
    </p>

    <p>
      Our goal is to help students, developers and professionals
      manage their daily tasks efficiently and stay productive.
    </p>
    </div>

  </section>

  {/* Contact */}
  <section className="contact-section">
      <div className="section-title">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you.</p>
      </div>

    <div className="contact-card">
      <p>📧 support@NexTask.com</p>
      <p>📱 +91 xxxxx xxxxx</p>
      <p>🌐 www.NexTask.com</p>
      <p>📍 Hyderabad, India</p>
    </div>

  </section>

  {/* Footer */}
  <footer className="footer">
    <p>© 2026 NexTask. All Rights Reserved.</p>
  </footer>

</div>
  )
}

export default Home