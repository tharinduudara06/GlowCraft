import React from 'react';
import './Artisans.css';

function Artisans() {
  const artisans = [
    {
      name: "Alexandra Vance",
      title: "CREATIVE DIRECTOR",
      specialty: "Color Transformations",
      rating: 5,
      image: `${process.env.PUBLIC_URL}/assets/1-72b55db7-6b94-4b45-a0dc-fb2c112cedf1.png`
    },
    {
      name: "Marcus Thorne",
      title: "LEAD ARTIST",
      specialty: "Realism Tattoos",
      rating: 4.9,
      image: `${process.env.PUBLIC_URL}/assets/2-f2c52bfd-28c8-4555-98f7-ab1763403810.png`
    },
    {
      name: "Elena Rossi",
      title: "SENIOR NAIL ARTIST",
      specialty: "Intricate Nail Art",
      rating: 4.8,
      image: `${process.env.PUBLIC_URL}/assets/3-6fdca8dd-6b9e-412d-8c3f-845f2e8aff6a.png`
    }
  ];

  return (
    <section id="artists" className="artisans">
      <div className="artisans-container">
        <h2>The Artisans</h2>
        <p className="artisans-subtitle">
          Meet the experts who transform visions into reality with precision and passion.
        </p>
        <div className="artisan-cards">
          {artisans.map((artisan, i) => (
            <div key={i} className="artisan-card">
              <img src={artisan.image} alt={artisan.name} className="artisan-image" />
              <div className="artisan-info">
                <div className="artisan-header">
                  <span className="artisan-name">{artisan.name}</span>
                  <span className="artisan-rating">
                    {artisan.rating} ★
                  </span>
                </div>
                <span className="artisan-title">{artisan.title}</span>
                <p className="artisan-specialty">{artisan.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Artisans;
