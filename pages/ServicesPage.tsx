import React from 'react';
import OurServices from '../components/OurServices';
import Pricing from '../components/Pricing';
import Process from '../components/Process';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-20">
      <OurServices />
      <Pricing />
      <Process />
    </div>
  );
};

export default ServicesPage;
