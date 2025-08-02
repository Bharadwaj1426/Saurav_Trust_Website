import React from "react";
import { Link } from "react-router-dom";
import "../Header/Header.css";

function Header() {
  return (
    <header className="header">
      {/* Main Navbar */}
      <div className="navbar">
        <div className="logo-section">
          <img src="imag.jpg" alt="SAATH Logo" className="logo" />
          <div className="logo-text">
            <h1>SAATH</h1>
            <p>Creating Inclusive Societies</p>
          </div>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/our-work">Our Work </Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/donate">Donate</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
