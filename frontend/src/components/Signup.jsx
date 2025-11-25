import React, { useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { setUser, setToken } = useContext(AuthContext);
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setErr("Passwords do not match");
    try {
      const res = await API.post("/auth/register", { name: form.name, email: form.email, password: form.password });
      setToken(res.data.token);
      setUser(res.data.user);
      nav("/dashboard");
    } catch (error) {
      setErr(error.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="auth-page split">
      {/* <div className="left-quote">
        <h2>Every big idea starts with a small step</h2>
      </div> */}
      <div className="right-card">
        <form className="card" onSubmit={submit}>
          <h2>Signup</h2>
          <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          <input placeholder="Confirm Password" type="password" value={form.confirm} onChange={e => setForm({...form, confirm: e.target.value})} required />
          {err && <p className="error">{err}</p>}
          <button className="btn green" type="submit">Sign up</button>
        </form>
      </div>
    </div>
  );
}
