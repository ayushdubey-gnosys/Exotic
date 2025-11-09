import React from 'react';
import OurServices from '../components/OurServices';
import Pricing from '../components/Pricing';
import Process from '../components/Process';

const ServicesPage: React.FC = () => {
  return (
    <>
      {/* <div className="pt-24 pb-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-4">
            Our <span className="text-brand-gold">Services</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional car care services delivered by certified experts
          </p>
        </div>
      </div> */}
      <OurServices />
      <Pricing />
      <Process />
    </>
  );
};

export default ServicesPage;
