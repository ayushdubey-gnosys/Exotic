import React from 'react';
import SEO from '../components/SEO';
import Contact from '../components/Contact';
import StudioLocator from '../components/StudioLocator';

const ContactPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Exotic Car Detailing Studio. Visit our studio in Bopal, Ahmedabad or contact us at +91 74350 10050. Find your nearest studio location across Gujarat."
        keywords="contact car detailing, Bopal Ahmedabad, exotic cars location, studio locator, car detailing near me"
        url="https://exoticcarstudio.com/contact"
      />
      <div className="pt-20">
        <StudioLocator />
        <Contact />
      </div>
    </>
  );
};

export default ContactPage;
