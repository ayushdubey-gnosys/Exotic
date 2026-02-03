import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { PpfIcon } from '../../components/icons';
import { RotateCcw, Eye, Shield, Mountain, Droplets, Sun } from 'lucide-react';

const PPFPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Paint Protection Film (PPF)"
        description="Self-healing PPF installation with 10-year warranty. Protect against rock chips, scratches, and environmental damage. Invisible paint protection film for front, premium, or full body coverage. Professional PPF installation Ahmedabad."
        keywords="PPF, paint protection film, self healing film, rock chip protection, clear bra, PPF installation, paint protection Ahmedabad, car wrap"
        url="https://exoticcarstudio.com/services/ppf"
        type="product"
        product={{
          price: "Variable",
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
              <PpfIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Paint Protection <span className="text-brand-gold">Film</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Paint Protection Film (PPF) is a high-grade thermoplastic polyurethane (TPU) film designed to protect automotive paint from stone chips, scratches, swirl marks, UV exposure, and chemical contaminants.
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
              Why Choose <span className="text-brand-gold">PPF?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The ultimate physical protection for your vehicle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Self-Healing',
                description: 'Minor scratches and swirl marks disappear with heat exposure automatically',
                Icon: RotateCcw
              },
              {
                title: 'Invisible Protection',
                description: 'Crystal clear film preserves your original paint color perfectly',
                Icon: Eye
              },
              {
                title: '10 Year Warranty',
                description: 'Industry-leading warranty coverage for complete peace of mind',
                Icon: Shield
              },
              {
                title: 'Rock Chip Protection',
                description: 'Absorbs impact from road debris and prevents paint damage',
                Icon: Mountain
              },
              {
                title: 'Stain Resistant',
                description: 'Protects against bird droppings, tree sap, and other contaminants',
                Icon: Droplets
              },
              {
                title: 'UV Resistant',
                description: 'Blocks harmful UV rays to prevent paint fading and oxidation',
                Icon: Sun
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

      {/* Types of PPF */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Types of <span className="text-brand-gold">PPF</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the finish that best suits your style
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Clear / Transparent',
                description: 'Preserves your original paint colour with an invisible layer of protection. The most popular choice for a factory-fresh look.',
                gradient: 'from-zinc-900/70 to-zinc-950/70'
              },
              {
                name: 'Matt / Satin',
                description: 'Transforms your finish into a smooth, non-reflective matte look while still offering full PPF protection underneath.',
                gradient: 'from-brand-gold/15 to-brand-bronze/10',
                popular: true
              },
              {
                name: 'Color',
                description: 'A fully coloured PPF that changes your vehicle\'s appearance entirely while protecting the original paint beneath.',
                gradient: 'from-zinc-900/70 to-zinc-950/70'
              }
            ].map((type, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl border transition-all duration-300 hover:scale-105 bg-gradient-to-br ${type.gradient} ${
                  type.popular ? 'border-2 border-brand-gold' : 'border border-brand-bronze/20'
                }`}
              >
                {type.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 bg-brand-gold text-black text-xs font-bold rounded-full">
                      Popular
                    </span>
                  </div>
                )}
                <h3 className="font-cinzel font-bold text-xl text-white mb-4 text-center">{type.name}</h3>
                <p className="text-gray-400 text-center leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Options */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Coverage <span className="text-brand-gold">Options</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the level of protection that suits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: 'Front Package',
                areas: ['Hood', 'Front Bumper', 'Fenders', 'Side Mirrors'],
                popular: false
              },
              {
                name: 'Premium Package',
                areas: ['Hood', 'Front Bumper', 'Fenders', 'Side Mirrors', 'Front Doors', 'Rocker Panels'],
                popular: true
              },
              {
                name: 'Full Front',
                areas: ['Entire front half', 'All doors', 'Rocker panels', 'A-pillars'],
                popular: false
              },
              {
                name: 'Full Body',
                areas: ['Complete vehicle', 'All painted surfaces', 'Maximum protection'],
                popular: false
              }
            ].map((option, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  option.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {option.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 bg-brand-gold text-black text-xs font-bold rounded-full">
                      Popular
                    </span>
                  </div>
                )}
                <h3 className="font-cinzel font-bold text-xl text-white mb-4 text-center">{option.name}</h3>
                <ul className="space-y-2">
                  {option.areas.map((area, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Process */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Installation <span className="text-brand-gold">Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Precision application by certified professionals
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Paint Correction & Preparation',
                description: 'Complete paint decontamination and correction to ensure perfect surface'
              },
              {
                step: '02',
                title: 'Precise Cutting & Fitting',
                description: 'Custom-cut film using computer-aided design for perfect fit'
              },
              {
                step: '03',
                title: 'Expert Installation',
                description: 'Wet application technique for bubble-free, perfect alignment'
              },
              {
                step: '04',
                title: 'Edge Sealing & Wrapping',
                description: 'Professional edge wrapping for maximum durability and invisible seams'
              },
              {
                step: '05',
                title: 'Curing & Quality Check',
                description: 'Proper drying time and comprehensive inspection before delivery'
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Protect Your Paint with <span className="text-brand-gold">PPF</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Get a free consultation and quote for your vehicle today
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

export default PPFPage;
