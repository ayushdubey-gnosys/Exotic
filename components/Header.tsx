import React, { useState, useEffect } from 'react';
import { PhoneIcon, MailIcon, ClockIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About Us', 'Services', 'Gallery', 'Blog', 'Contact Us'];
  const serviceDropdownLinks = ['Graphene Ceramic Coating', 'Aegis PPF', 'Crystalshield Ceramic Coating', 'Car Detailing Services', 'Washing Services'];

  return (
    <>
      {/* Top bar */}
      <div className="bg-black/80 text-brand-light-gray text-xs hidden lg:block">
        <div className="container mx-auto px-8 flex justify-between items-center py-2">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <PhoneIcon className="h-4 w-4 text-brand-gold"/>
                    <span>+1 800 123 4567</span>
                </div>
                 <div className="flex items-center gap-2">
                    <MailIcon className="h-4 w-4 text-brand-gold"/>
                    <span>contact@exoticcarstudio.com</span>
                </div>
                 <div className="flex items-center gap-2">
                    <ClockIcon className="h-4 w-4 text-brand-gold"/>
                    <span>Mon - Sat: 09.00 - 18.00 (By Appointment)</span>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <a href="#" className="hover:text-white transition-colors"><FacebookIcon className="h-4 w-4" /></a>
                <a href="#" className="hover:text-white transition-colors"><TwitterIcon className="h-4 w-4" /></a>
                <a href="#" className="hover:text-white transition-colors"><InstagramIcon className="h-4 w-4" /></a>
            </div>
        </div>
      </div>
      {/* Main header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/90 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <a href="#" className="flex items-center gap-2 text-white">
                <div className="flex flex-col items-start leading-none border-l-2 border-r-2 border-brand-gold px-2">
                    <span className="font-cinzel font-bold text-xl tracking-[0.2em] text-brand-gold">EXOTIC CAR</span>
                    <span className="text-xs tracking-[0.1em] text-brand-silver -mt-1">DETAILING STUDIO</span>
                </div>
              </a>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                link === 'Services' ? (
                  <div key={link} className="relative" onMouseEnter={() => setIsServicesOpen(true)} onMouseLeave={() => setIsServicesOpen(false)}>
                    <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center">
                      {link}
                      <svg className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-60 bg-brand-dark rounded-md shadow-lg border border-gray-800 transition-all duration-300 ease-in-out ${isServicesOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                        <div className="py-2">
                          {serviceDropdownLinks.map(serviceLink => (
                            <a key={serviceLink} href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-brand-gray hover:text-white transition-colors">{serviceLink}</a>
                          ))}
                        </div>
                      </div>
                  </div>
                ) : (
                  <a key={link} href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group">
                    {link}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                  </a>
                )
              ))}
            </nav>
            <div className="flex items-center">
              <a href="#" className="px-5 py-2.5 text-sm font-semibold text-black bg-brand-gold hover:bg-brand-gold/80 transition-all duration-300 rounded-md transform hover:scale-105">
                Book Your Service
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;