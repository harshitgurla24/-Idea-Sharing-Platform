import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="landing">
      <div className="hero">
        <div className="hero-left">
          <h1>Turn Your Ideas Into Reality</h1>
          <p>Share, Learn and Build Together</p>
          <Link to="/signup" className="btn big green">Get Started</Link>
        </div>
        {/* <div className="hero-right">
          <div className="illustration">[Illustration]</div>
        </div> */}
      </div>
      <footer className="landing-footer">
        <p>About • Contact • Social</p>
      </footer>
    </section>
  );
}
