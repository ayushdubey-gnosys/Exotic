import React from 'react';
import { Link } from 'react-router-dom';

const BrandsBar = () => {
  const brands = [
    { name: 'Ferrari', slug: 'ferrari', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Lamborghini', slug: 'lamborghini', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Rolls-Royce', slug: 'rolls-royce', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Bentley', slug: 'bentley', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Bugatti', slug: 'bugatti', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Aston Martin', slug: 'aston-martin', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Pagani', slug: 'pagani', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Koenigsegg', slug: 'koenigsegg', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Porsche', slug: 'porsche', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'BMW', slug: 'bmw', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mercedes-Benz', slug: 'mercedes-benz', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Audi', slug: 'audi', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Lexus', slug: 'lexus', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Jaguar', slug: 'jaguar', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Land Rover', slug: 'land-rover', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Maserati', slug: 'maserati', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Cadillac', slug: 'cadillac', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Alfa Romeo', slug: 'alfa-romeo', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Toyota', slug: 'toyota', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Honda', slug: 'honda', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Nissan', slug: 'nissan', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mazda', slug: 'mazda', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Volkswagen', slug: 'volkswagen', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Hyundai', slug: 'hyundai', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Kia', slug: 'kia', size: 'h-20 w-20 md:h-28 md:w-28' },
  ];

  return (
    <div className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-bronze/5 via-transparent to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
            <h3 className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
              Trusted By Excellence
            </h3>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-cinzel font-bold text-white">
            Brands We've <span className="text-brand-gold">Protected</span>
          </h2>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...brands, ...brands].map(({ name, slug, size }, index) => (
              <div
                key={index}
                className="group flex-shrink-0 mx-6 transition-all duration-500 hover:scale-105"
              >
                <div className="relative p-5 bg-zinc-900/60 backdrop-blur-md border border-brand-bronze/30 rounded-lg hover:border-brand-gold hover:bg-zinc-900/80 hover:shadow-lg hover:shadow-brand-gold/20 transition-all duration-500">
                  <img
                    src={`/logos/${slug}.png`}
                    alt={name}
                    className={`${size} relative object-contain transition-all duration-500 cursor-pointer filter brightness-0 invert opacity-80 group-hover:opacity-100`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 60s linear infinite;
          width: max-content;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-20">
        {/* Subtle accent orbs */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-bronze/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-brand-bronze/20 to-brand-bronze/10 backdrop-blur-xl border border-brand-bronze/30 rounded-full mb-8 animate-slide-down delay-200">
              <span className="text-brand-gold font-bold text-sm tracking-wider">✨ TRUSTED BY 2.5M+ CAR OWNERS</span>
            </div>

            <h1 className="font-cinzel font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4">
              <span className="block text-white leading-tight mb-2 animate-slide-up delay-300">
                India's Premier
              </span>
              <span className="block text-brand-bronze leading-tight mb-2 animate-slide-up delay-400">
                Car Detailing
              </span>
              <span className="block text-white leading-tight animate-slide-up delay-500">
                Studios
              </span>
            </h1>

            <p className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in delay-600 px-4">
              Experience world-class car care with{' '}
              <span className="font-bold text-brand-gold">125+ locations</span>{' '}
              across{' '}
              <span className="font-bold text-brand-gold">75+ cities</span>
            </p>

            <div className="mt-8 md:mt-12 flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 justify-center animate-slide-up delay-700 px-4">
              <Link
                to="/contact"
                className="group px-6 sm:px-8 py-3 md:py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-base md:text-lg text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50 text-center"
              >
                <span className="flex items-center justify-center gap-2">
                  Find Nearest Studio
                  <svg className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>

              <Link
                to="/services"
                className="px-6 sm:px-8 py-3 md:py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-base md:text-lg text-white backdrop-blur-xl transition-all duration-300 transform hover:scale-105 text-center"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-3 gap-3 sm:gap-6 md:gap-8 max-w-3xl mx-auto px-4">
              {[
                { number: '2.5M+', label: 'Happy Customers', delay: 'delay-200' },
                { number: '125+', label: 'Studios', delay: 'delay-300' },
                { number: '75+', label: 'Cities', delay: 'delay-400' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`p-3 sm:p-4 md:p-6 bg-gradient-to-br from-zinc-900/80 to-zinc-800/60 backdrop-blur-xl border-2 border-brand-bronze/40 rounded-xl md:rounded-2xl transition-all duration-300 hover:scale-105 hover:border-brand-gold hover:shadow-lg hover:shadow-brand-gold/20 animate-bounce-in ${stat.delay}`}
                >
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-gold mb-1 md:mb-2 font-cinzel">
                    {stat.number}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <BrandsBar />
    </>
  );
};

export default Hero;
