import React from 'react';
import Contact from '../components/Contact';
import StudioLocator from '../components/StudioLocator';
import Newsletter from '../components/Newsletter';

const ContactPage: React.FC = () => {
  return (
    <>
      <div className="pt-24 pb-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-4">
            Get in <span className="text-brand-gold">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Find a studio near you or contact us for inquiries
          </p>
        </div>
      </div>
      <StudioLocator />
      <Contact />
      <Newsletter />
    </>
  );
};

export default ContactPage;
