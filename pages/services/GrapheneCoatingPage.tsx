import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { GrapheneCoatingIcon } from '../../components/icons';
import { Flame, Droplets, Sparkles, Zap, Waves, Clock } from 'lucide-react';

const GrapheneCoatingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Nano Graphene Service"
        description="Next-generation nano graphene coating with superior heat resistance and 5-10 years durability. Enhanced hydrophobic properties, self-healing, and better flexibility than ceramic coating."
        keywords="nano graphene coating, graphene car coating, heat resistant coating, advanced coating technology, graphene vs ceramic, car coating Ahmedabad, nano graphene"
        url="https://exoticcarstudio.com/services/graphene-coating"
        type="product"
        product={{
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-3 mb-6">
                <GrapheneCoatingIcon className="h-16 w-16 text-brand-gold" />
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
                Nano <span className="text-brand-gold">Graphene</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Nano Graphene Coating is a next-generation paint protection solution engineered for extreme durability, superior gloss, and enhanced resistance against harsh environmental conditions. Infused with graphene nano-technology, it creates a stronger, more flexible protective layer than traditional ceramic coatings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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
            <div className="relative">
              <img
                src="/ProductImages/NANO GRAPHENE/NANO GRAPHENE.png"
                alt="Nano Graphene"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl shadow-brand-gold/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              The Future of <span className="text-brand-gold">Protection</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Advanced graphene technology outperforms traditional ceramic coatings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Heat Resistant',
                description: 'Superior thermal conductivity dissipates heat faster than ceramic',
                Icon: Flame
              },
              {
                title: 'Water Repellent',
                description: 'Enhanced hydrophobic properties with extreme water beading',
                Icon: Droplets
              },
              {
                title: 'Enhanced Gloss',
                description: 'Deeper, richer shine with incredible depth and clarity',
                Icon: Sparkles
              },
              {
                title: 'Anti-Static',
                description: 'Reduces dust and dirt attraction keeping car cleaner longer',
                Icon: Zap
              },
              {
                title: 'Flexibility',
                description: 'More flexible than ceramic, reducing risk of cracking',
                Icon: Waves
              },
              {
                title: '7+ Years',
                description: 'Extended durability outlasting traditional ceramic coatings',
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

      {/* Comparison Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Graphene vs <span className="text-brand-gold">Ceramic</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              See why graphene is the superior choice
            </p>
          </div>

          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-brand-gold/30">
                  <th className="text-left py-4 px-6 text-white font-cinzel">Feature</th>
                  <th className="text-center py-4 px-6 text-brand-gold font-cinzel">Graphene</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-cinzel">Ceramic</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Durability', graphene: '7+ Years', ceramic: '3-5 Years' },
                  { feature: 'Heat Resistance', graphene: 'Excellent', ceramic: 'Good' },
                  { feature: 'Water Beading', graphene: '120°+', ceramic: '110°' },
                  { feature: 'Flexibility', graphene: 'High', ceramic: 'Medium' },
                  { feature: 'Gloss Enhancement', graphene: 'Superior', ceramic: 'Very Good' },
                  { feature: 'Anti-Static', graphene: 'Yes', ceramic: 'No' }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-brand-bronze/10 hover:bg-brand-gold/5 transition-colors">
                    <td className="py-4 px-6 text-white">{row.feature}</td>
                    <td className="py-4 px-6 text-center text-brand-gold font-bold">{row.graphene}</td>
                    <td className="py-4 px-6 text-center text-gray-400">{row.ceramic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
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
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Experience the <span className="text-brand-gold">Future</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Upgrade to graphene coating and enjoy superior protection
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

export default GrapheneCoatingPage;
