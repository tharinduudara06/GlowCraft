import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

function CTA() {
  return (
    <section className="cta">
      <div className="cta-content">
        <h2>Ready for Your GlowCraft Moment?</h2>
        <p>Spaces fill up fast. Secure your session with our specialists today.</p>
        <Link to="/book" className="cta-btn">START YOUR TRANSFORMATION</Link>
      </div>
    </section>
  );
}

export default CTA;
