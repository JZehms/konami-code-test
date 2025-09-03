import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { mockUser } from "../mockData";
import Input from "../components/Input";
import Button from "../components/Button";
import "./LoginPageStyle.css";

export default function LoginPage({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (username === mockUser.username && password === mockUser.password) {
      setIsLoggedIn(true);
      navigate("/login-success");
    } else {
      setError("Invalid credentials, please try again.");
    }
  };

  return (
    <div className="login">
      <h1>KONAMI CODERS</h1>
      <form onSubmit={handleSubmit}>
        {error && <div className="error">{error}</div>}
        <Input
          placeholder="Username"
          value={username}
          onChange={setUsername}
          id="username"
        />
        <Input
          placeholder="Password"
          type="password"
          id="password"
          value={password}
          onChange={setPassword}
        />
        <Button type="submit">Login</Button>
        {/* Will update if I need an actual password reset page */}
        <p className="passwordReset">
          <a className="passwordStyle" href="#" onClick={(e) => e.preventDefault()}>
            Forgot Password?
          </a>
        </p>
      </form>
    </div>
  );
}

LoginPage.propTypes = {
  setIsLoggedIn: PropTypes.func.isRequired,
};
