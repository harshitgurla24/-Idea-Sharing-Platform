import React, { useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { setUser, setToken } = useContext(AuthContext);
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      setToken(res.data.token);
      setUser(res.data.user);
      nav("/dashboard");
    } catch (error) {
      setErr(error.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="auth-page split">
      {/* <div className="left-quote">
        <h2>Every big idea starts with a small step</h2>
      </div> */}
      <div className="right-card">
        <form className="card" onSubmit={submit}>
          <h2>Login</h2>
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          {err && <p className="error">{err}</p>}
          <button className="btn blue" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
