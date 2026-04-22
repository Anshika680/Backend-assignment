import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login({ setToken }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/v1/auth/login", { email, password });
      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Login</h2>
        <input style={styles.input} type="email"    placeholder="Email"    value={email}    onChange={(e) => setEmail(e.target.value)}    onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
        <input style={styles.input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
        <button style={styles.button} onClick={handleLogin}>Login</button>
        <p style={styles.register}>Don't have an account? <span style={styles.link} onClick={() => navigate("/register")}>Register</span></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f0f2f5" },
  box:       { background: "#fff", padding: "2rem", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: "320px", display: "flex", flexDirection: "column", gap: "12px" },
  title:     { margin: "0 0 8px", fontSize: "22px", fontWeight: "600", textAlign: "center" },
  input:     { padding: "10px 12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "14px", outline: "none" },
  button:    { padding: "10px", background: "#111", color: "#fff", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: "500", cursor: "pointer" },
  register:  { textAlign: "center", fontSize: "13px", color: "#666", margin: 0 },
  link:      { color: "#111", fontWeight: "600", cursor: "pointer" },
};