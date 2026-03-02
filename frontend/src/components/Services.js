import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const services = [
    {
      title: "Master Haircut",
      description: "Precision cut including wash and luxury styling.",
      image: `${process.env.PUBLIC_URL}/assets/5-0bc5a48b-4f4f-4417-8df5-c24f98ffde75.png`
    },
    {
      title: "Balayage Artistry",
      description: "Hand-painted highlights for a sun-kissed, natural look.",
      image: `${process.env.PUBLIC_URL}/assets/3-6fdca8dd-6b9e-412d-8c3f-845f2e8aff6a.png`
    },
    {
      title: "Luxury Gel Manicure",
      description: "Nail shaping, cuticle care, and long-lasting gel polish.",
      image: `${process.env.PUBLIC_URL}/assets/2-f2c52bfd-28c8-4555-98f7-ab1763403810.png`
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="services-header">
          <span className="section-tag">CRAFTSMANSHIP</span>
          <div className="services-title-row">
            <h2>Curated Beauty Services</h2>
            <Link to="/services" className="view-all">VIEW ALL SERVICES</Link>
          </div>
        </div>
        <div className="service-cards">
          {services.map((service, i) => (
            <div key={i} className="service-card">
              <div className="service-card-image">
                <img src={service.image} alt={service.title} />
                <div className="service-card-overlay" />
              </div>
              <div className="service-card-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/book" className="service-btn">DETAILS & BOOKING</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
