import React from 'react';
import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      quote: "The best hair transformation I have ever had. Alexandra is a magician!",
      name: "Sarah Jenkins",
      service: "BALAYAGE ARTISTRY",
      image: `${process.env.PUBLIC_URL}/assets/1-72b55db7-6b94-4b45-a0dc-fb2c112cedf1.png`
    },
    {
      quote: "Incredible detail on my tattoo. Marcus truly listened to my story.",
      name: "David Miller",
      service: "CUSTOM TATTOO",
      image: `${process.env.PUBLIC_URL}/assets/2-f2c52bfd-28c8-4555-98f7-ab1763403810.png`
    }
  ];

  return (
    <section id="about" className="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-content">
          <div className="quote-mark">"</div>
          <h2>
            Trusted by Those Who Value <span className="accent">Style</span>
          </h2>
          <div className="testimonial-list">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-item">
                <div className="testimonial-quote">{t.quote}</div>
                <div className="testimonial-author">
                  <img src={t.image} alt={t.name} className="author-avatar" />
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-service">{t.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="testimonials-image">
          <img src={`${process.env.PUBLIC_URL}/assets/4-a084fd3e-0a9d-47eb-882c-f10e8a65768f.png`} alt="GlowCraft client" />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
