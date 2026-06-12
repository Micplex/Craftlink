import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo_dark.png";
import "../styles/login.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState("customer");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save username for personalized greeting
    localStorage.setItem("user_name", username);
    
    if (accountType === "provider") {
      navigate("/provider-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="cl-login-page">
      <div className="cl-login-card">
        <div className="cl-login-header">
          <div className="cl-login-logo-wrapper">
            <img src={logo} alt="CraftLink Logo" className="cl-login-header-logo" />
            <div className="cl-login-logo">CraftLink</div>
          </div>
          <h1 className="cl-login-title">Welcome Back</h1>
          <p className="cl-login-subtitle">
            Sign in to continue to your account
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
            Service Provider
          </button>
        </div>

        <form onSubmit={handleSubmit} className="cl-login-form">
          <label className="cl-login-label">
            Username
            <input
              type="text"
              className="cl-login-input"
              placeholder="e.g. johndoe123"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>

          <label className="cl-login-label">
            Password
            <input
              type="password"
              className="cl-login-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="cl-login-button" style={{ marginTop: '10px' }}>
            Sign In
          </button>

          <p style={{ textAlign: "center", marginTop: "24px", color: "var(--color-text-dim)", fontSize: "0.95rem" }}>
            Don&apos;t have an account? <span onClick={() => navigate("/signup")} style={{ color: "var(--color-gold)", cursor: "pointer", fontWeight: "600", marginLeft: '4px' }}>Sign Up</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

