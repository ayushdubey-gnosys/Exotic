import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, MailIcon, ClockIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Franchise', href: '/franchise' },
    { name: 'Contact', href: '/contact' },
  ];

  const serviceDropdownLinks = [
    { name: 'Ceramic Coating', href: '/services#ceramic' },
    { name: 'Paint Protection Film', href: '/services#ppf' },
    { name: 'Graphene Coating', href: '/services#graphene' },
    { name: 'Premium Detailing', href: '/services#detailing' },
    { name: 'Interior Protection', href: '/services#interior' }
  ];

  return (
    <>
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
            <a href="#" className="hover:text-brand-gold transition-colors">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href="#" className="hover:text-brand-gold transition-colors">
              <TwitterIcon className="h-4 w-4" />
            </a>
            <a href="#" className="hover:text-brand-gold transition-colors">
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 animate-slide-down ${
        isScrolled 
          ? 'bg-brand-dark/95 backdrop-blur-lg border-b border-brand-gold/10 shadow-lg shadow-brand-gold/5' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-3 text-white group">
                <img 
                  src="/logo.png" 
                  alt="Exotic Car Detailing Studio" 
                  className="h-16 w-auto transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="flex flex-col items-start leading-none border-l-2 border-r-2 border-brand-gold px-2 group-hover:border-brand-bronze transition-all">
                  <span className="font-cinzel font-bold text-xl tracking-[0.2em] text-brand-gold group-hover:text-brand-bronze transition-colors">
                    EXOTIC CAR
                  </span>
                  <span className="text-xs tracking-[0.1em] text-brand-silver -mt-1">
                    DETAILING STUDIO
                  </span>
                </div>
              </Link>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                link.hasDropdown ? (
                  <div 
                    key={link.name} 
                    className="relative" 
                    onMouseEnter={() => setIsServicesOpen(true)} 
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <button className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors flex items-center">
                      {link.name}
                      <svg 
                        className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-brand-dark/95 backdrop-blur-xl rounded-lg shadow-2xl border border-brand-bronze/20 transition-all duration-300 ${
                      isServicesOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
                    }`}>
                      <div className="py-2">
                        {serviceDropdownLinks.map(serviceLink => (
                          <a 
                            key={serviceLink.name} 
                            href={serviceLink.href}
                            onClick={() => setIsServicesOpen(false)}
                            className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-bronze/10 hover:text-brand-gold transition-colors"
                          >
                            {serviceLink.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link 
                    key={link.name} 
                    to={link.href} 
                    className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </Link>
                )
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a 
                href="#contact" 
                className="hidden md:block px-5 py-2.5 text-sm font-semibold text-black bg-brand-gold hover:bg-brand-gold/90 transition-all duration-300 rounded-lg transform hover:scale-105 hover:shadow-lg hover:shadow-brand-gold/50"
              >
                Book Your Service
              </a>

              <button 
                className="md:hidden text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-brand-gold/10">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    to={link.href}
                    className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <a 
                  href="#contact" 
                  className="px-5 py-2.5 text-sm font-semibold text-black bg-brand-gold hover:bg-brand-gold/90 transition-all duration-300 rounded-lg text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book Your Service
                </a>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
