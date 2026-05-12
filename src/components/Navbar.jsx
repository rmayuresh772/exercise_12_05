import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "20px", background: "#222" }}>
      <Link
        to="/"
        style={{ color: "white", marginRight: "15px" }}
      >
        Home
      </Link>

      <Link
        to="/projects"
        style={{ color: "white", marginRight: "15px" }}
      >
        Projects
      </Link>

      <Link
        to="/dashboard"
        style={{ color: "white", marginRight: "15px" }}
      >
        Dashboard
      </Link>

      <Link
        to="/login"
        style={{ color: "white" }}
      >
        Login
      </Link>
    </nav>
  );
}

export default Navbar;