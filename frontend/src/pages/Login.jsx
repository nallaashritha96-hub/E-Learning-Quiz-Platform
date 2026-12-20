
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      const { token, user } = response.data;

      if (user.role !== role) {
        setError(`This account is not registered as ${role}.`);
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="form-container">
      <h2>{role === "admin" ? "Admin Login" : "Student Login"}</h2>

      <div>
        <button
          type="button"
          onClick={() => {
            setRole("student");
            setError("");
          }}
        >
          Student Login
        </button>

        <button
          type="button"
          onClick={() => {
            setRole("admin");
            setError("");
          }}
        >
          Admin Login
        </button>
      </div>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          {role === "admin" ? "Admin Login" : "Student Login"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {role === "student" && (
        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      )}
    </div>
  );
}
