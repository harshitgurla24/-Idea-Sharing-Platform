import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogout = () => {
    if (typeof logout === 'function') logout();
    nav("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">IdeaShare</Link>
      </div>
      <div className="nav-right">
        <Link to="/" className="btn green">Home</Link>
        <Link to="/dashboard" className="btn green">Explore</Link>
        <Link to="/add" className="btn green">Add Idea</Link>
        {user ? (
          <>
            <span className="username">Hi, {user?.name || "User"}</span>
            <button className="btn ghost" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn green">Login</Link>
            <Link to="/signup" className="btn green">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
