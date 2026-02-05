import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { InteriorCleaningIcon } from '../../components/icons';

const InteriorCleaningPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Interior Deep Cleaning Service"
        description="Comprehensive interior cleaning including leather care, fabric cleaning, and odor removal for your vehicle."
        keywords="interior cleaning, car interior, leather cleaning, fabric cleaning, odor removal, car interior detailing"
        url="https://exoticcarstudio.com/services/interior-cleaning"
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
                  <InteriorCleaningIcon className="h-16 w-16 text-brand-gold" />
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
                  Interior <span className="text-brand-gold">Deep Cleaning</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Comprehensive interior cleaning including leather care, fabric cleaning, and odor removal
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/ProductImages/Interior Deep Cleaning/close-up-car-care-process.jpg"
                  alt="Interior Deep Cleaning"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl shadow-brand-gold/20"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-cinzel font-bold text-white mb-4">
                What's <span className="text-brand-gold">Included?</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                A thorough deep clean covering every detail of your interior
              </p>
            </div>
            <div className="max-w-2xl mx-auto bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20 rounded-2xl p-10">
              <ul className="space-y-5">
                {[
                  'Car Wash Basic Package',
                  'Seat Cleaning using Foam Shampoo',
                  'Carpet Cleaning and Vacuum',
                  'Dashboard AC Vent Deep Clean',
                  'Door Trims and Door Pads Clean',
                  'All Plastic Part Dressing',
                  'Roof Top with Foam',
                  'Exotic Premium Perfume'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <svg className="w-6 h-6 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-200 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default InteriorCleaningPage;
