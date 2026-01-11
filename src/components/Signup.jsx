import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.accessToken) {
      navigate("/profile");
    }
  }, [navigate]);

  const handleSignUp = () => {
    const { name, email, password, confirmPassword } = formData;
    if (!name || !email || !password || !confirmPassword) {
      setError("Error: All Fields Are mandatory");
      setSuccess("");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(
        "Error: Please enter a valid email address (e.g., name@domain.com)"
      );
      setSuccess("");
      return;
    }
    if (password.length < 8) {
    setError("Error: Password must be at least 8 characters long");
    setSuccess("");
    return;
  }
    if (password !== confirmPassword) {
      setError("Error: Password Does Not Match");
      setSuccess("");
      return;
    }
    const accessToken =
      Math.random().toString(36).substring(2, 10) +
      Math.random().toString(36).substring(2, 10);
    const userData = { name, email, password, accessToken };
    localStorage.setItem("user", JSON.stringify(userData));
    setError("");
    setSuccess("Successfully Signed Up !");

    setTimeout(() => {
      navigate("/profile");
    }, 1500);
  };

  return (
    <div className="container">
      <h1>SignUp</h1>
      <input
        type="text"
        placeholder="Full name"
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        onChange={(e) =>
          setFormData({ ...formData, confirmPassword: e.target.value })
        }
      />
      {error && <div className="error-text">{error}</div>}
      {success && <div className="success-text">{success}</div>}
      <button className="btn" onClick={handleSignUp}>
        SignUp
      </button>
    </div>
  );
};

export default Signup;
