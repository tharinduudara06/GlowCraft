import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { services, artisans } from '../data/bookingData';
import './Reservation.css';

function Reservation() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedArtisan, setSelectedArtisan] = useState(null);
  const [preferredDate, setPreferredDate] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleArtisanSelect = (artisan) => {
    setSelectedArtisan(artisan);
    setStep(3);
  };

  const handleBackToServices = () => {
    setSelectedService(null);
    setSelectedArtisan(null);
    setStep(1);
  };

  const handleBackToArtisans = () => {
    setSelectedArtisan(null);
    setStep(2);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    // TODO: Connect to backend API
    console.log('Booking:', { selectedService, selectedArtisan, preferredDate });
    setConfirmed(true);
  };

  const getImageUrl = (filename) => `${process.env.PUBLIC_URL}/assets/${filename}`;

  if (confirmed) {
    return (
      <>
        <Header />
        <div className="reservation-page">
          <div className="reservation-container">
            <div className="reservation-success">
              <h1>Appointment Confirmed!</h1>
              <p>We'll see you soon for your {selectedService?.title} with {selectedArtisan?.name}.</p>
              <Link to="/" className="success-btn">BACK TO HOME</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="reservation-page">
        <div className="reservation-container">
          <div className="reservation-header">
            <h1 className="reservation-title">Reservation</h1>
            <span className="reservation-step">STEP {step} OF 3</span>
          </div>

          {/* Step 1: Select Your Service */}
          {step === 1 && (
            <div className="reservation-card">
              <h2 className="card-title">Select Your Service</h2>
              <div className="service-grid">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    className="service-option"
                    onClick={() => handleServiceSelect(service)}
                  >
                    <div className="service-option-image">
                      <img src={getImageUrl(service.image)} alt={service.title} />
                    </div>
                    <div className="service-option-info">
                      <span className="service-option-name">{service.title}</span>
                      <span className="service-option-price">{service.price}</span>
                      <span className="service-option-duration">{service.duration}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Choose an Artisan */}
          {step === 2 && (
            <div className="reservation-card">
              <h2 className="card-title">Choose an Artisan</h2>
              <div className="artisan-grid">
                {artisans.map((artisan) => (
                  <button
                    key={artisan.id}
                    type="button"
                    className="artisan-option"
                    onClick={() => handleArtisanSelect(artisan)}
                  >
                    <img src={getImageUrl(artisan.image)} alt={artisan.name} className="artisan-option-avatar" />
                    <span className="artisan-option-name">{artisan.name}</span>
                    <span className="artisan-option-title">{artisan.title}</span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={handleBackToServices} className="back-link">
                ← BACK TO SERVICES
              </button>
            </div>
          )}

          {/* Step 3: Confirm Details */}
          {step === 3 && (
            <div className="reservation-card">
              <h2 className="card-title">Confirm Details</h2>
              <form onSubmit={handleConfirm} className="confirm-form">
                <div className="confirm-row">
                  <span className="confirm-label">SERVICE</span>
                  <span className="confirm-value">{selectedService?.title}</span>
                </div>
                <div className="confirm-row">
                  <span className="confirm-label">SPECIALIST</span>
                  <span className="confirm-value">{selectedArtisan?.name}</span>
                </div>
                <div className="confirm-row">
                  <label htmlFor="date" className="confirm-label">PREFERRED DATE</label>
                  <input
                    type="date"
                    id="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="confirm-date-input"
                    required
                  />
                </div>
                <div className="confirm-actions">
                  <button type="submit" className="confirm-btn">CONFIRM APPOINTMENT</button>
                  <button
                    type="button"
                    onClick={handleBackToArtisans}
                    className="back-btn"
                  >
                    BACK
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Reservation;
