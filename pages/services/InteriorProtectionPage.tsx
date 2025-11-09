import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { InteriorCleaningIcon } from '../../components/icons';
import { Sparkles, Armchair, Wind, Gauge, Shield, WandSparkles } from 'lucide-react';

const InteriorProtectionPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Interior Protection Service"
        description="Comprehensive interior cleaning and protection including leather care, fabric protection, steam cleaning, and odor removal. Professional interior detailing with Scotchgard treatment. Packages starting from ₹3,999."
        keywords="interior protection, car interior cleaning, leather conditioning, fabric protection, Scotchgard, interior detailing, odor removal, steam cleaning, car interior care"
        url="https://exoticcarstudio.com/services/interior-protection"
        type="product"
        product={{
          price: "3999",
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
              <InteriorCleaningIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Interior <span className="text-brand-gold">Protection</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Comprehensive interior cleaning and protection including leather, fabric, and trim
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

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Complete Interior <span className="text-brand-gold">Care</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Professional treatment for every interior surface
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Deep Clean',
                description: 'Thorough vacuuming and steam cleaning of all surfaces',
                Icon: Sparkles,
                features: ['Complete vacuuming', 'Steam cleaning', 'Stain removal', 'Carpet shampooing']
              },
              {
                title: 'Leather Care',
                description: 'Professional cleaning, conditioning, and protection',
                Icon: Armchair,
                features: ['pH-balanced cleaning', 'Deep conditioning', 'UV protection', 'Color restoration']
              },
              {
                title: 'Odor Removal',
                description: 'Eliminate unwanted smells with ozone treatment',
                Icon: Wind,
                features: ['Ozone treatment', 'Air vent cleaning', 'Fabric deodorizing', 'Long-lasting freshness']
              },
              {
                title: 'Dashboard Protection',
                description: 'Clean and protect all plastic and vinyl surfaces',
                Icon: Gauge,
                features: ['Deep cleaning', 'UV protectant', 'Anti-static coating', 'Matte/gloss finish']
              },
              {
                title: 'Fabric Protection',
                description: 'Guard against stains and spills on fabric surfaces',
                Icon: Shield,
                features: ['Scotchgard treatment', 'Stain resistance', 'Water repellent', '1-year protection']
              },
              {
                title: 'Trim Restoration',
                description: 'Restore and protect interior trim pieces',
                Icon: WandSparkles,
                features: ['Cleaning', 'Color restoration', 'Protection coating', 'Scratch removal']
              }
            ].map((service, index) => {
              const Icon = service.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Service <span className="text-brand-gold">Packages</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the right level of protection for your interior
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Basic Clean',
                duration: '2 Hours',
                price: '₹3,999',
                features: [
                  'Vacuuming',
                  'Dashboard cleaning',
                  'Door panel cleaning',
                  'Window cleaning',
                  'Basic odor treatment'
                ]
              },
              {
                name: 'Premium Care',
                duration: '4 Hours',
                price: '₹8,999',
                features: [
                  'Deep vacuuming',
                  'Steam cleaning',
                  'Leather conditioning',
                  'Fabric protection',
                  'Complete odor removal',
                  'Dashboard protection',
                  '6-month warranty'
                ],
                popular: true
              },
              {
                name: 'Ultimate Protection',
                duration: '6 Hours',
                price: '₹15,999',
                features: [
                  'Complete deep cleaning',
                  'Premium leather treatment',
                  'Full fabric protection',
                  'Ozone odor treatment',
                  'Trim restoration',
                  'Headliner cleaning',
                  'Carpet shampooing',
                  '1-year warranty'
                ]
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-black text-sm font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-2xl text-white mb-2">{plan.name}</h3>
                  <p className="text-brand-bronze text-sm mb-4">{plan.duration}</p>
                  <div className="text-4xl font-bold text-brand-gold mb-2">{plan.price}</div>
                  <p className="text-sm text-gray-400">Starting price</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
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
                    plan.popular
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
              Restore Your Interior <span className="text-brand-gold">Beauty</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Book professional interior protection today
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

export default InteriorProtectionPage;
