import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Products from '../components/Products';
import OurServices from '../components/OurServices';
import Testimonials from '../components/Testimonials';

const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Premium Car Detailing Services in Ahmedabad"
        description="Exotic Car Detailing Studio offers premium ceramic coating, paint protection film (PPF), graphene coating, and luxury car detailing services in Ahmedabad, Gujarat. 7+ Studios across Gujarat."
        keywords="car detailing Ahmedabad, ceramic coating Gujarat, PPF India, exotic car care, luxury car detailing, paint protection, graphene coating, premium detailing Bopal"
        url="https://exoticcarstudio.com"
      />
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
