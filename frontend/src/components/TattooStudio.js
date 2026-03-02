import React from 'react';
import './TattooStudio.css';

function TattooStudio() {
  return (
    <section className="tattoo-studio">
      <div className="tattoo-studio-container">
        <span className="section-tag">UNDERGROUND ART</span>
        <h2>GlowCraft Tattoo Studio</h2>
        <p>
          Our private tattoo studio offers a sterile, luxury environment for custom fine-line and realism work by world-renowned artists.
        </p>
        <a href="#artists" className="browse-link">BROWSE ARTISTS &gt;</a>
      </div>
    </section>
  );
}

export default TattooStudio;
