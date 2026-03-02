import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">GlowCraft</Link>
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/services">SERVICES</Link>
          <a href="/#about">ABOUT</a>
          <a href="/#contact">CONTACT</a>
        </nav>
        <div className="header-actions">
          <Link to="/login" className="login-link">LOGIN</Link>
          <Link to="/book" className="book-btn">BOOK NOW</Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
