import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CarDetailingIcon } from '../../components/icons';
import { Music, Sofa, Monitor, Car } from 'lucide-react';

const audioUpgrades = [
  { name: "Focal", description: "Premium French audio engineering" },
  { name: "BLAM Audio", description: "High-performance audio systems" },
  { name: "JL Audio", description: "Industry-leading subwoofers" },
  { name: "Accession", description: "Professional grade components" },
  { name: "Musway", description: "German engineered excellence" },
  { name: "Helix", description: "Precision audio tuning" },
  { name: "Sound Magus", description: "High-fidelity solutions" },
  { name: "Groundzero", description: "Competition-grade systems" },
  { name: "Recoil", description: "Premium audio cables" }
];

const CarCustomisationPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Car Customisation Service"
        description="Complete car customisation including audio upgrades, interior enhancements, body kits, and electronics. Transform your vehicle at Exotic Car Detailing Studio."
        keywords="car customisation, audio upgrades, body kits, interior upgrades, car electronics, steering wheel upgrade"
        url="https://exoticcarstudio.com/services/car-customisation"
      />
      <div className="min-h-screen">
        <section className="relative py-20 sm:py-32 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-3 mb-6">
                  <CarDetailingIcon className="h-16 w-16 text-brand-gold" />
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
                  Car <span className="text-brand-gold">Customisation</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Complete car customisation including audio upgrades, interior enhancements, body kits, and electronics
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/hero/02.png"
                  alt="Car Customisation"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl shadow-brand-gold/20"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-cinzel font-bold text-white mb-12 text-center">
              Customisation <span className="text-brand-gold">Categories</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Audio Upgrades', description: 'Premium audio systems from world-renowned brands', Icon: Music },
                { title: 'Interior Enhancements', description: 'Seat covers, trim upgrades, and complete interior makeovers', Icon: Sofa },
                { title: 'Electronics & Steering', description: 'Android players and steering wheel upgrades', Icon: Monitor },
                { title: 'Body Kits', description: 'Transform your vehicle with premium body kits', Icon: Car }
              ].map((category, index) => (
                <div key={index} className="bg-zinc-900/50 p-6 rounded-xl border border-brand-bronze/20 hover:border-brand-gold/50 transition-all">
                  <category.Icon className="h-10 w-10 text-brand-gold mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{category.title}</h3>
                  <p className="text-gray-400">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audio Brands Section */}
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-cinzel font-bold text-brand-gold mb-4 text-center">
              Audio Upgrades
            </h2>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Transform your driving experience with premium audio systems from world-renowned brands
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {audioUpgrades.map((brand, index) => (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-xl p-6 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                >
                  <div className="text-center">
                    <h4 className="text-lg font-cinzel font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                      {brand.name}
                    </h4>
                    <p className="text-gray-400 text-xs">
                      {brand.description}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interior & Body Kits Section */}
        <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-zinc-900/50 p-8 rounded-2xl border border-brand-bronze/20">
                <h3 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">Interior Enhancements</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Seat Covers & Interior Upgrade
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Custom-fit designs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Premium materials
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Professional installation
                  </li>
                </ul>
              </div>

              <div className="bg-zinc-900/50 p-8 rounded-2xl border border-brand-bronze/20">
                <h3 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">Electronics & Body Kits</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Android Players with GPS
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Steering Wheel Upgrades
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Premium Body Kits
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                    Aerodynamic designs
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Get Your Customisation Quote
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default CarCustomisationPage;
