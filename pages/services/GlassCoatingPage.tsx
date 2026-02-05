import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CeramicCoatingIcon } from '../../components/icons';
import { Sparkles, Shield, Droplets, Sun } from 'lucide-react';

const GlassCoatingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Glass Coating Service"
        description="Advanced glass coating technology providing crystal clear protection with hydrophobic properties for lasting shine."
        keywords="glass coating, crystal clear coating, hydrophobic coating, car protection, glass coating Ahmedabad"
        url="https://exoticcarstudio.com/services/glass-coating"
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
                  <CeramicCoatingIcon className="h-16 w-16 text-brand-gold" />
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
                  Glass <span className="text-brand-gold">Coating</span>
                </h1>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Glass Coating is a silica-based protective layer applied to automotive glass surfaces to enhance hydrophobicity, improve visibility in rain, and reduce adhesion of dirt, water spots, and road contaminants.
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
                  src="/ProductImages/GLASS COATING/Copy of GLASS.png"
                  alt="Glass Coating"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl shadow-brand-gold/20"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-cinzel font-bold text-white mb-12 text-center">
              Why Choose <span className="text-brand-gold">Glass Coating?</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Crystal Clear Finish', description: 'Invisible protection with enhanced clarity', Icon: Sparkles },
                { title: 'Hydrophobic Effect', description: 'Water beads and rolls off easily', Icon: Droplets },
                { title: 'UV Protection', description: 'Shields paint from harmful UV rays', Icon: Sun },
                { title: '3-5 Years Durability', description: 'Long-lasting protection for your vehicle', Icon: Shield }
              ].map((feature, index) => (
                <div key={index} className="bg-zinc-900/50 p-6 rounded-xl border border-brand-bronze/20 hover:border-brand-gold/50 transition-all">
                  <feature.Icon className="h-10 w-10 text-brand-gold mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Investment Plans Section */}
        <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
                Investment <span className="text-brand-gold">Plans</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Choose the perfect package for your vehicle
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: 'BASIC',
                  features: [
                    'Single Time Process',
                    'Advanced Paint Correction',
                    'Exterior Application of Coating'
                  ]
                },
                {
                  name: 'PREMIUM',
                  subtitle: '3 Years Protection',
                  features: [
                    'Every Year Full Process Repeat till 3rd Year',
                    'Advanced Paint Correction',
                    'Interior and Exterior Fiber Coating',
                    'Glass Coating',
                    'Free Layer on Insurance Claimed Part',
                    'Interior Deep Cleaning Every Year'
                  ],
                  popular: true
                },
                {
                  name: 'ULTIMATE',
                  subtitle: '5 Years Protection',
                  features: [
                    'Every Year Full Process Repeat till 5th Year',
                    'Advanced Paint Correction',
                    'Interior and Exterior Fiber Coating',
                    'Glass Coating',
                    'Free Layer on Insurance Claimed Part',
                    'Interior Deep Cleaning Every Year'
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
                    {plan.subtitle && (
                      <p className="text-brand-bronze text-sm mb-2">{plan.subtitle}</p>
                    )}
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
                    Get Quote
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
                Protect Your <span className="text-brand-gold">Glass Surfaces</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Book your glass coating service today for crystal clear visibility all year round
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

export default GlassCoatingPage;
