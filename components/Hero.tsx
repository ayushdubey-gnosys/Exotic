import React from 'react';
import { BmwIcon, MclarenIcon, MaseratiIcon, MercedesIcon, AudiIcon, BentleyIcon, MustangIcon, KiaIcon } from './icons';

const BrandsBar = () => (
  <div className="bg-brand-dark py-8">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
        <h3 className="text-sm font-semibold tracking-wider text-brand-light-gray flex-shrink-0">BRANDS WE'VE PROTECTED:</h3>
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-gray-500">
            {/* Staggered animation for brand icons */}
            <BmwIcon className="h-8 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '0.5s' }} />
            <MclarenIcon className="h-6 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '0.6s' }} />
            <MaseratiIcon className="h-8 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '0.7s' }} />
            <MercedesIcon className="h-8 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '0.8s' }} />
            <AudiIcon className="h-7 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '0.9s' }} />
            <BentleyIcon className="h-8 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '1s' }} />
            <MustangIcon className="h-10 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '1.1s' }} />
            <KiaIcon className="h-5 animate-fade-in-up filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" style={{ animationDelay: '1.2s' }} />
        </div>
      </div>
    </div>
  </div>
);


const Hero: React.FC = () => {
  return (
    <>
      <section className="relative min-h-[80vh] flex items-center justify-center text-center overflow-hidden">
         <div 
          className="absolute inset-0 bg-cover bg-center z-0 ken-burns" 
          style={{backgroundImage: "url('https://images.unsplash.com/photo-1617083222379-92a8848d8b67?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-left">
              <div className="font-cinzel font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight overflow-hidden">
                <div className="animate-reveal-text">India's Premier Chain Of</div>
              </div>
              <div className="font-cinzel font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight overflow-hidden">
                <div className="animate-reveal-text" style={{animationDelay: '0.2s'}}><span className="text-brand-gold">Car Detailing</span> Studios</div>
              </div>
              
              <p className="mt-6 text-lg text-brand-light-gray max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                  2.5 Million+ car owners have trusted us to protect their car's paint. Our studio has <span className="font-bold text-white">125+ locations</span> in <span className="font-bold text-white">75+ cities</span>.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                  <a
                    href="#"
                    className="group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-black bg-brand-gold rounded-md transition-all duration-300 hover:bg-brand-gold/80 transform hover:scale-105"
                  >
                    Find the nearest studio
                  </a>
              </div>
          </div>
        </div>
      </section>
      <BrandsBar />
    </>
  );
};

export default Hero;