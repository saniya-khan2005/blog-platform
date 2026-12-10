import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await axios.post(`${API_URL}/api/signup`, { 
        name,
        email,
        password,
      });

      // After successful signup, redirect to login page
      navigate("/login");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  }

 return (
  <div className="auth-page">
    <div className="auth-card">
     <h2 className="auth-title">Create Account</h2> 
      <p className="auth-subtitle">Join and start sharing your stories</p>

      <form onSubmit={handleSubmit} className="auth-form">
        <input 
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        />
        <input
         type="email"
         placeholder="Email"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
         required
         />
        <input 
         type="password"
         placeholder="Password"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
         required
         />
         <button type="submit" className="btn-primary auth-submit">Sign Up</button>
      </form>

      {error && <p className="error-text">{error}</p>}

      <p className="auth-footer">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  </div>
 );
  }

  export default Signup;