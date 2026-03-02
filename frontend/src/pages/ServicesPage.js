import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { serviceCategories, servicesList } from '../data/servicesData';
import './ServicesPage.css';

function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredServices = activeFilter === 'ALL'
    ? servicesList
    : servicesList.filter((s) => s.category === activeFilter);

  const getImageUrl = (filename) => `${process.env.PUBLIC_URL}/assets/${filename}`;

  return (
    <>
      <Header />
      <div className="services-page">
        <div className="services-page-container">
          <div className="services-page-header">
            <h1>Our Services</h1>
            <p className="services-page-subtitle">
              Explore our range of premium beauty and tattoo services. Every session is tailored to your unique identity.
            </p>
          </div>

          <div className="services-filters">
            {serviceCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="services-grid">
            {filteredServices.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-card-image-wrap">
                  <img src={getImageUrl(service.image)} alt={service.title} className="service-card-image" />
                  <span className="service-card-price">{service.price}</span>
                </div>
                <div className="service-card-body">
                  <span className="service-card-meta">{service.category} • {service.duration}</span>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-description">{service.description}</p>
                  <Link to="/book" className="service-card-btn">BOOK APPOINTMENT</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ServicesPage;
