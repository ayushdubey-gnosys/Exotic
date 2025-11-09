import React from 'react';
import SEO from '../components/SEO';
import OurServices from '../components/OurServices';
import Pricing from '../components/Pricing';
import Process from '../components/Process';

const ServicesPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Our Services"
        description="Comprehensive car detailing and protection services including ceramic coating, PPF installation, graphene coating, premium detailing, interior protection, and maintenance wash. Professional car care services in Ahmedabad."
        keywords="car detailing services, ceramic coating service, PPF installation, graphene coating, car wash, interior detailing, paint correction, car protection services Ahmedabad"
        url="https://exoticcarstudio.com/services"
      />
      <div className="pt-20">
        <OurServices />
        <Pricing />
        <Process />
      </div>
    </>
  );
};

export default ServicesPage;
