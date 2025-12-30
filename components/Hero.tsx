import React from 'react';
import { Link } from 'react-router-dom';

const BrandsBar = () => {
  const brands = [
    { name: 'Aston Martin', slug: 'aston-martin', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Audi', slug: 'audi', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Bentley', slug: 'bentley', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'BMW', slug: 'bmw', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Chevrolet', slug: 'chevrolet', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Ducati', slug: 'ducati', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Ferrari', slug: 'ferrari', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Ford', slug: 'ford', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Genesis', slug: 'genesis', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Harley-Davidson', slug: 'harley', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Honda', slug: 'honda', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Hyundai', slug: 'hyundai', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Jaguar', slug: 'jaguar', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Jeep', slug: 'jeep', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Kawasaki', slug: 'kawasaki', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Kia', slug: 'kia', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Lamborghini', slug: 'lamborghini', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Land Rover', slug: 'land-rover', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Lexus', slug: 'lexus', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mahindra', slug: 'mahindra', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Maserati', slug: 'maserati', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'McLaren', slug: 'mclaren', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mercedes-Benz', slug: 'mercedes', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'MG', slug: 'mg', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mini Cooper', slug: 'mini-cooper', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Nissan', slug: 'nissan', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Porsche', slug: 'porsche', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Rolls-Royce', slug: 'rolls-royce', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Skoda', slug: 'skoda', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Toyota', slug: 'toyota', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Volkswagen', slug: 'volkswagen', size: 'h-20 w-20 md:h-28 md:w-28' },
  ];

  return (
    <div className="relative py-20 overflow-hidden ">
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
          <div className="flex" style={{ width: 'max-content', animation: 'scroll 60s linear infinite' }} onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'} onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}>
            {[...brands, ...brands].map(({ name, slug, size }, index) => (
              <div
                key={index}
                className="group flex-shrink-0 mx-6 transition-all duration-500 hover:scale-105"
              >
                <div className="relative p-5 bg-black backdrop-blur-md border border-brand-bronze/30 rounded-lg hover:border-brand-gold hover:bg-zinc-900/80 hover:shadow-lg hover:shadow-brand-gold/20 transition-all duration-500">
                  <img
                    src={`/logos/${slug}.png`}
                    alt={name}
                    className={`${size} relative object-contain transition-all duration-500 cursor-pointer opacity-80 group-hover:opacity-100`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden -mt-[140px] pt-[160px]">
        {/* Background with minimal gradient overlay */}
        <div className="absolute inset-0 -top-[140px]">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-[1]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20 z-[2]"></div>
        </div>

        {/* Car Image - Right Side - Extends to cover nav */}
        <div className="absolute right-0 -top-[300px] -bottom-[100px] w-full lg:w-3/5 z-0">
          <div className="relative w-full h-full overflow-hidden">
            <img
              src="/hero/3149677-3840x2160-desktop-hd-pagani-huayra-background-photo.jpg"
              alt="Luxury Car Detailing"
              className="absolute inset-0 w-full h-full object-cover object-center min-h-[120vh] min-w-full"
              
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 lg:via-black/10 to-transparent"></div>
        </div>

        {/* Content - Left Side */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto mb-20">
            <div className="lg:w-1/2">
              <div className="inline-block px-5 py-1.5 bg-gradient-to-r from-brand-bronze/20 to-brand-bronze/10 backdrop-blur-xl border border-brand-bronze/30 rounded-full mb-6 animate-slide-down delay-200">
                <span className="text-brand-gold font-bold text-xs tracking-wider"> TRUSTED BY 1,00,000+ CAR OWNERS</span>
              </div>

              <h1 className="font-cinzel font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5 text-left">
                <span className="block text-white leading-tight mb-2 animate-slide-up delay-300">
                  India's Premier
                </span>
                <span className="block text-brand-gold leading-tight mb-2 animate-slide-up delay-400">
                  Car Detailing
                </span>
                <span className="block text-white leading-tight animate-slide-up delay-500">
                  Studios
                </span>
              </h1>

              <p className="mt-4 text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed animate-fade-in delay-600 text-left">
                Experience world-class car care with{' '}
                <span className="font-bold text-brand-gold">7+ studios</span>{' '}
                across{' '}
                <span className="font-bold text-brand-gold">Gujarat</span>
              </p>

              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4 animate-slide-up delay-700">
                <Link
                  to="/contact"
                  className="group px-5 sm:px-6 py-2.5 md:py-3 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-sm md:text-base text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50 text-center"
                >
                  <span className="flex items-center justify-center gap-2">
                    Find Nearest Studio
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>

                <Link
                  to="/services"
                  className="px-5 sm:px-6 py-2.5 md:py-3 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-sm md:text-base text-white backdrop-blur-xl transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-8 md:mt-12 grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { number: '1,00,000+', label: 'Happy Customers', delay: 'delay-200' },
                  { number: '7+', label: 'Studios', delay: 'delay-300' },
                  { number: 'Gujarat', label: 'Across', delay: 'delay-400' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`p-2.5 sm:p-4 md:p-5 bg-gradient-to-br from-zinc-900/70 to-zinc-800/50 backdrop-blur-xl border-2 border-brand-bronze/40 rounded-xl transition-all duration-300 hover:scale-105 hover:border-brand-gold hover:shadow-lg hover:shadow-brand-gold/20 animate-bounce-in ${stat.delay}`}
                  >
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-brand-gold mb-1 font-cinzel">
                      {stat.number}
                    </h3>
                    <p className="text-xs text-gray-300 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Accent orbs */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute top-40 left-10 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-40 left-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
        </div>

        {/* Bottom gradient fade to blend with next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black z-[3] pointer-events-none"></div>
      </section>
      <BrandsBar />
    </>
  );
};

export default Hero;
