import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import Services from '../components/Services';
import TattooStudio from '../components/TattooStudio';
import Artisans from '../components/Artisans';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Artisans />
        <TattooStudio />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </>
  );
}

export default HomePage;
