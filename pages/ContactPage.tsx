import React from 'react';
import Contact from '../components/Contact';
import StudioLocator from '../components/StudioLocator';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-20">
      <StudioLocator />
      <Contact />
    </div>
  );
};

export default ContactPage;
