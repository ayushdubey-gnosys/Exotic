import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Products from '../components/Products';
import OurServices from '../components/OurServices';
import Testimonials from '../components/Testimonials';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <Products />
      <OurServices />
      <Testimonials />
    </>
  );
};

export default HomePage;
