import React from 'react';
import { Link } from 'react-router-dom';
import { CarIcon } from './icons';

const ProjectShowcase: React.FC = () => {
  const services = [
    { name: 'Exo Armour-Ceramic Coating', link: '/services/ceramic-coating' },
    { name: 'Nano Graphene', link: '/services/graphene-coating' },
    { name: 'Paint Protection Film', link: '/services/ppf' },
    { name: 'Interior Deep Cleaning', link: '/services/interior-cleaning' },
    { name: 'Car Customisation', link: '/services/car-customisation' }
  ];

  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-brand-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-3 text-brand-gold mb-4">
                <CarIcon className="h-5 w-5"/>
                <span className="font-semibold text-sm tracking-widest">OUR PORTFOLIO</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-6">
                EXPLORE OUR RECENT PROJECTS
            </h2>
            <p className="text-brand-light-gray mb-8">
                Take a closer look at how we bring automotive masterpieces back to life. From multi-stage paint correction to flawless PPF installation, our projects showcase true precision and care.
            </p>
            <div className="space-y-4">
                {services.map(service => (
                    <Link
                      to={service.link}
                      key={service.name}
                      className="block text-xl font-semibold text-gray-300 hover:text-brand-gold transition-colors"
                    >
                      {service.name}
                    </Link>
                ))}
            </div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
                <img
                  src="/hero/3149677-3840x2160-desktop-hd-pagani-huayra-background-photo.jpg"
                  alt="Car Detailing Showcase"
                  className="rounded-lg w-full object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-brand-dark/80 backdrop-blur-sm p-4 rounded-md text-center">
                    <p className="text-white font-semibold">RESTORE ULTIMATE SHINE AND GLOSS</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
