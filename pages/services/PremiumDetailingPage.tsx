import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CarDetailingIcon } from '../../components/icons';
import { Car, Armchair } from 'lucide-react';

const PremiumDetailingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Premium Car Detailing"
        description="Complete interior and exterior car detailing for showroom-quality finish. Professional paint correction, deep cleaning, leather care, and wax protection. Premium detailing packages from ₹2,999. Best car detailing Ahmedabad."
        keywords="car detailing, premium detailing, paint correction, interior detailing, exterior detailing, auto detailing, car polishing, professional detailing Ahmedabad"
        url="https://exoticcarstudio.com/services/premium-detailing"
        type="product"
        product={{
          price: "2999",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <CarDetailingIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Premium <span className="text-brand-gold">Detailing</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Complete interior and exterior detailing for showroom-quality finish
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section id="services" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              What's <span className="text-brand-gold">Included</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive detailing from top to bottom
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Exterior Services */}
            <div className="space-y-6">
              <h3 className="text-2xl font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-3">
                <Car className="w-8 h-8" />
                Exterior Detailing
              </h3>
              {[
                { title: 'Deep Cleaning', desc: 'pH-balanced foam wash and decontamination' },
                { title: 'Paint Correction', desc: 'Multi-stage polishing to remove imperfections' },
                { title: 'Clay Bar Treatment', desc: 'Remove embedded contaminants' },
                { title: 'Wheel & Tire Cleaning', desc: 'Deep clean wheels, tires, and wheel wells' },
                { title: 'Glass Treatment', desc: 'Crystal clear windows and windshield' },
                { title: 'Trim Restoration', desc: 'Restore faded plastic and rubber trim' },
                { title: 'Chrome Polishing', desc: 'Mirror-like shine on all chrome parts' },
                { title: 'Final Wax/Sealant', desc: 'Protective layer for lasting shine' }
              ].map((service, index) => (
                <div key={index} className="flex gap-4 p-4 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-2 border-brand-gold/30 rounded-lg hover:border-brand-gold transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-white mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-400">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interior Services */}
            <div className="space-y-6">
              <h3 className="text-2xl font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-3">
                <Armchair className="w-8 h-8" />
                Interior Detailing
              </h3>
              {[
                { title: 'Vacuuming', desc: 'Complete interior including trunk and crevices' },
                { title: 'Steam Cleaning', desc: 'Deep clean seats, carpets, and mats' },
                { title: 'Leather Care', desc: 'Clean, condition, and protect leather surfaces' },
                { title: 'Dashboard & Console', desc: 'Clean and dress all interior surfaces' },
                { title: 'Door Panels', desc: 'Clean and protect all door trim and pockets' },
                { title: 'Air Vent Cleaning', desc: 'Remove dust from all vents' },
                { title: 'Odor Removal', desc: 'Eliminate unwanted smells completely' },
                { title: 'Final Protection', desc: 'UV protectant on all interior surfaces' }
              ].map((service, index) => (
                <div key={index} className="flex gap-4 p-4 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-2 border-brand-gold/30 rounded-lg hover:border-brand-gold transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-white mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-400">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailing Packages */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Choose Your <span className="text-brand-gold">Package</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From basic to complete transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Express Detail',
                duration: '2-3 Hours',
                price: '₹2,999',
                features: [
                  'Exterior hand wash',
                  'Wheel cleaning',
                  'Interior vacuuming',
                  'Dashboard cleaning',
                  'Windows cleaning',
                  'Tire dressing'
                ]
              },
              {
                name: 'Premium Detail',
                duration: '5-6 Hours',
                price: '₹8,999',
                features: [
                  'Complete exterior detailing',
                  'Single-stage paint correction',
                  'Complete interior detailing',
                  'Leather conditioning',
                  'Engine bay cleaning',
                  'Wax protection',
                  '3-month protection'
                ],
                popular: true
              },
              {
                name: 'Ultimate Detail',
                duration: '8-10 Hours',
                price: '₹15,999',
                features: [
                  'Full exterior restoration',
                  'Multi-stage paint correction',
                  'Deep interior restoration',
                  'Engine bay detailing',
                  'Headlight restoration',
                  'Premium wax/sealant',
                  '6-month protection'
                ]
              }
            ].map((pkg, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  pkg.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-black text-sm font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-2xl text-white mb-2">{pkg.name}</h3>
                  <p className="text-brand-bronze text-sm mb-4">{pkg.duration}</p>
                  <div className="text-4xl font-bold text-brand-gold mb-2">{pkg.price}</div>
                  <p className="text-sm text-gray-400">Starting price</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Transform Your Vehicle <span className="text-brand-gold">Today</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Experience the difference of professional detailing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default PremiumDetailingPage;
