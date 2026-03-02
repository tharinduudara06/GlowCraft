import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-column footer-brand">
          <h3>GlowCraft</h3>
          <p>
            Experience the fusion of high-fashion beauty and underground art. Our multi-disciplinary studio brings your vision to life with elegance.
          </p>
          <div className="social-links">
            <a href="#instagram">INSTAGRAM</a>
            <a href="#facebook">FACEBOOK</a>
            <a href="#pinterest">PINTEREST</a>
            <a href="#tiktok">TIKTOK</a>
          </div>
        </div>
        <div className="footer-column footer-services">
          <h4>SERVICES</h4>
          <ul>
            <li><a href="#hair">Hair Styling</a></li>
            <li><a href="#tattoo">Tattoo Studio</a></li>
            <li><a href="#nails">Nail Art</a></li>
            <li><a href="#piercing">Ear Piercing</a></li>
          </ul>
        </div>
        <div className="footer-column footer-visit">
          <h4>VISIT US</h4>
          <p>123 Artisans Lane</p>
          <p>Chelsea, NY 10011</p>
          <p>Mon-Sat: 10am - 8pm</p>
          <p>Sun: 11am - 5pm</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 GlowCraft. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
