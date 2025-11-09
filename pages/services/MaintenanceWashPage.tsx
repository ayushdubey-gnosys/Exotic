import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CarWashIcon } from '../../components/icons';
import { Scale, CheckCircle, Sparkles, Droplets, Leaf, Clock } from 'lucide-react';

const MaintenanceWashPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Maintenance Wash Service"
        description="pH-balanced maintenance wash to preserve your ceramic or graphene coating. Safe two-bucket method, scratch-free washing, and protection maintenance. Wash subscription plans from ₹999 per wash. Best car wash Ahmedabad."
        keywords="maintenance wash, car wash, pH balanced wash, coating maintenance, ceramic coating wash, safe car wash, car wash subscription, regular car wash Ahmedabad"
        url="https://exoticcarstudio.com/services/maintenance-wash"
        type="product"
        product={{
          price: "999",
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
              <CarWashIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Maintenance <span className="text-brand-gold">Wash</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Regular maintenance washing to preserve your car's finish and protection
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Why Regular <span className="text-brand-gold">Maintenance?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Keep your protection working at its best
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'pH Balanced',
                description: 'Gentle formula that will not strip your ceramic or graphene coating',
                Icon: Scale
              },
              {
                title: 'Safe Formula',
                description: 'No harsh chemicals that could damage your paint protection',
                Icon: CheckCircle
              },
              {
                title: 'Scratch-Free',
                description: 'Two-bucket method and premium microfiber for safe washing',
                Icon: Sparkles
              },
              {
                title: 'Protection Maintenance',
                description: 'Helps maintain the hydrophobic properties of your coating',
                Icon: Droplets
              },
              {
                title: 'Contamination Removal',
                description: 'Removes dirt, bird droppings, and environmental fallout',
                Icon: Leaf
              },
              {
                title: 'Extended Lifespan',
                description: 'Regular care extends the life of your protection investment',
                Icon: Clock
              }
            ].map((feature, index) => {
              const Icon = feature.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Wash Process */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Our Wash <span className="text-brand-gold">Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Safe and effective washing technique
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Pre-Rinse',
                description: 'High-pressure rinse to remove loose dirt and debris'
              },
              {
                step: '02',
                title: 'Foam Application',
                description: 'pH-balanced snow foam to break down contaminants safely'
              },
              {
                step: '03',
                title: 'Two-Bucket Wash',
                description: 'Hand wash with premium microfiber mitt and grit guards'
              },
              {
                step: '04',
                title: 'Thorough Rinse',
                description: 'Complete rinse to remove all soap and loosened dirt'
              },
              {
                step: '05',
                title: 'Drying & Finish',
                description: 'Blown dry and hand-dried with premium microfiber towels'
              },
              {
                step: '06',
                title: 'Wheel & Tire Care',
                description: 'Wheels cleaned and tires dressed for complete finish'
              }
            ].map((process, index) => (
              <div
                key={index}
                className="flex gap-6 p-6 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-4 border-brand-gold/50 rounded-lg group hover:border-brand-gold transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 flex items-center justify-center border border-brand-gold/30">
                    <span className="font-cinzel font-bold text-xl text-brand-gold">{process.step}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-cinzel font-bold text-xl text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {process.title}
                  </h3>
                  <p className="text-gray-400">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Plans */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Wash <span className="text-brand-gold">Plans</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose a plan that fits your schedule
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: 'Single Wash',
                frequency: 'One-time',
                price: '₹999',
                features: [
                  'Complete hand wash',
                  'Wheel cleaning',
                  'Tire dressing',
                  'Window cleaning'
                ]
              },
              {
                name: 'Monthly',
                frequency: '4 Washes/Month',
                price: '₹2,999',
                savings: 'Save ₹997',
                features: [
                  'Everything in Single Wash',
                  'Priority booking',
                  'Free interior vacuum',
                  'Dashboard wipe'
                ]
              },
              {
                name: 'Quarterly',
                frequency: '12 Washes/Quarter',
                price: '₹7,999',
                savings: 'Save ₹3,989',
                popular: true,
                features: [
                  'Everything in Monthly',
                  'Free detailing spray',
                  'Wheel sealant',
                  'Door jamb cleaning',
                  '1 free premium wash'
                ]
              },
              {
                name: 'Annual',
                frequency: '52 Washes/Year',
                price: '₹29,999',
                savings: 'Save ₹21,949',
                features: [
                  'Everything in Quarterly',
                  'Unlimited washes',
                  'Free maintenance wax',
                  'Coating booster',
                  '2 free premium details',
                  'VIP treatment'
                ]
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 bg-brand-gold text-black text-xs font-bold rounded-full">
                      Best Value
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-xl text-white mb-2">{plan.name}</h3>
                  <p className="text-brand-bronze text-xs mb-3">{plan.frequency}</p>
                  <div className="text-3xl font-bold text-brand-gold mb-1">{plan.price}</div>
                  {plan.savings && (
                    <p className="text-xs text-green-400 font-semibold">{plan.savings}</p>
                  )}
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-xs">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Subscribe
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Keep Your Car <span className="text-brand-gold">Spotless</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Subscribe to a wash plan and never worry about car cleaning again
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Start Subscription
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

export default MaintenanceWashPage;
