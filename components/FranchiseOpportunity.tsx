import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, BookOpen, Briefcase, Wrench, Rocket } from 'lucide-react';

const FranchiseOpportunity: React.FC = () => {
  const benefits = [
    { Icon: Trophy, title: 'Proven Business Model', desc: 'Join India\'s largest detailing chain' },
    { Icon: BookOpen, title: 'Complete Training', desc: 'Academy-certified training program' },
    { Icon: Briefcase, title: 'Marketing Support', desc: 'Full marketing & branding assistance' },
    { Icon: Wrench, title: 'Technical Support', desc: '24/7 operational guidance' },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-brand-dark">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bronze/5 via-transparent to-brand-bronze/5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-brand-bronze/20 to-brand-bronze/10 border border-brand-bronze/30 rounded-full mb-6">
              <span className="text-brand-gold font-semibold flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Become a Passionpreneur
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze leading-tight">
              Franchise Opportunity
            </h2>
            
            <p className="text-xl text-brand-light-gray mb-8 leading-relaxed">
              Turn your passion for automobiles into a thriving business. Join our network of 125+ successful studios and be part of India's car care revolution.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {benefits.map((benefit) => {
                const Icon = benefit.Icon;
                return (
                  <div
                    key={benefit.title}
                    className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/10 rounded-2xl hover:border-brand-bronze/30 transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <Icon className="w-10 h-10 text-brand-gold mb-3" />
                    <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-sm text-brand-light-gray">{benefit.desc}</p>
                  </div>
                );
              })}
            </div>

            <Link
              to="/franchise"
              className="inline-block group px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50"
            >
              <span className="flex items-center gap-2">
                Explore Franchise Opportunities
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-brand-bronze/20 group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/20 via-transparent to-brand-bronze/20" />
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop"
                alt="Franchise Opportunity"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="p-6 bg-black/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
                  <h3 className="text-3xl font-bold text-brand-gold mb-2 font-cinzel">₹25L - ₹40L</h3>
                  <p className="text-brand-silver">Investment Range</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseOpportunity;
