import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo_dark.png";
import "../styles/login.css";

const SignupPage = () => {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState("customer");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // In a real app, perform API registration call here
    navigate("/login");
  };

  return (
    <div className="cl-login-page">
      <div className="cl-login-card">
        <div className="cl-login-header">
          <div className="cl-login-logo-wrapper">
            <img src={logo} alt="CraftLink Logo" className="cl-login-header-logo" />
            <div className="cl-login-logo">CraftLink</div>
          </div>
          <h1 className="cl-login-title">Create Account</h1>
          <p className="cl-login-subtitle">
            Join CraftLink and find the best artisans
          </p>
        </div>

        <div className="cl-login-toggle" style={{ marginBottom: '24px' }}>
          <button
            type="button"
            className={`cl-login-toggle__option ${
              accountType === "customer" ? "cl-login-toggle__option--active" : ""
            }`}
            onClick={() => setAccountType("customer")}
          >
            Customer
          </button>
          <button
            type="button"
            className={`cl-login-toggle__option ${
              accountType === "provider" ? "cl-login-toggle__option--active" : ""
            }`}
            onClick={() => setAccountType("provider")}
          >
            Provider
          </button>
        </div>

        <form onSubmit={handleSubmit} className="cl-login-form">
          <label className="cl-login-label">
            Username
            <input
              type="text"
              name="username"
              className="cl-login-input"
              placeholder="johndoe123"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </label>

          <label className="cl-login-label">
            Email Address
            <input
              type="email"
              name="email"
              className="cl-login-input"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label className="cl-login-label">
            Password
            <input
              type="password"
              name="password"
              className="cl-login-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <label className="cl-login-label">
            Confirm Password
            <input
              type="password"
              name="confirmPassword"
              className="cl-login-input"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="cl-login-button" style={{ marginTop: '20px' }}>
            Create Account
          </button>

          <p style={{ textAlign: "center", marginTop: "24px", color: "var(--color-text-dim)", fontSize: "0.95rem" }}>
            Already have an account? <span onClick={() => navigate("/login")} style={{ color: "var(--color-gold)", cursor: "pointer", fontWeight: "600", marginLeft: '4px' }}>Log In</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
