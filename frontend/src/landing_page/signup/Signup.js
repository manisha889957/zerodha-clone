import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { API_URL, DASHBOARD_URL } from "../../config";
import "./Auth.css";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 2) err.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone))
      err.phone = "Enter a valid 10-digit mobile number";
    if (form.password.length < 6)
      err.password = "Password must be at least 6 characters";
    if (form.confirm !== form.password) err.confirm = "Passwords do not match";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/signup`, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        password: form.password,
      });
      // hand the token to the dashboard app (it runs on a different port)
      window.location.href = `${DASHBOARD_URL}/?token=${data.token}`;
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Cannot reach server. Is the backend running?"
      );
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>Open a free account</h2>
        <p className="sub">Create your account and start investing.</p>

        {serverError && <div className="auth-error">{serverError}</div>}

        <label htmlFor="name">Full name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <div className="field-error">{errors.name}</div>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <div className="field-error">{errors.email}</div>}

        <label htmlFor="phone">Mobile number (optional)</label>
        <input id="phone" name="phone" value={form.phone} onChange={handleChange} maxLength={10} />
        {errors.phone && <div className="field-error">{errors.phone}</div>}

        <label htmlFor="password">Password</label>
        <div className="pw-row">
          <input
            id="password"
            name="password"
            type={showPw ? "text" : "password"}
            value={form.password}
            onChange={handleChange}
          />
          <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}>
            {showPw ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && <div className="field-error">{errors.password}</div>}

        <label htmlFor="confirm">Confirm password</label>
        <input
          id="confirm"
          name="confirm"
          type={showPw ? "text" : "password"}
          value={form.confirm}
          onChange={handleChange}
        />
        {errors.confirm && <div className="field-error">{errors.confirm}</div>}

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Sign up"}
        </button>

        <p className="switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;