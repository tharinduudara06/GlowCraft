import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Book Your <span className="highlight">Perfect</span> Look Today
          </h1>
          <p>
            Experience the pinnacle of artistic beauty. From custom tattoos to master-tier hair styling, we define elegance in every detail.
          </p>
          <div className="hero-buttons">
            <Link to="/book" className="btn-primary">BOOK APPOINTMENT</Link>
            <a href="/#services" className="btn-secondary">EXPLORE SERVICES</a>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span className="arrow">↓</span>
      </div>
    </section>
  );
}

export default Hero;
