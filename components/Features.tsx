import React from 'react';
import { TechnicianIcon, RocketIcon, WrenchIcon, CarFleetIcon } from './icons';

const featureData = [
    {
        icon: <TechnicianIcon className="h-8 w-8" />,
        title: "MASTER DETAILERS",
        description: "Our certified artisans possess years of experience with high-end vehicle finishes."
    },
    {
        icon: <WrenchIcon className="h-8 w-8" />,
        title: "ADVANCED TECHNOLOGY",
        description: "We utilize cutting-edge tools and products for flawless, lasting results."
    },
    {
        icon: <RocketIcon className="h-8 w-8" />,
        title: "METICULOUS CRAFTSMANSHIP",
        description: "Every vehicle is treated with unparalleled attention to detail and care."
    },
    {
        icon: <CarFleetIcon className="h-8 w-8" />,
        title: "BESPOKE PACKAGES",
        description: "Tailored services to meet the unique needs of your prized automobile."
    }
];

const Features: React.FC = () => {
    return (
        <section id="features" className="relative py-24">
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            Why Choose Us
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Excellence in Every <span className="text-brand-gold">Detail</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {featureData.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative animate-fade-in"
                            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
                            <div className="relative h-full p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl transition-all duration-500 hover:border-brand-gold/50 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/10">
                                <div className="mb-6">
                                    {React.cloneElement(feature.icon, {
                                        className: 'h-12 w-12 text-brand-gold transition-all duration-500 group-hover:scale-110 group-hover:rotate-6'
                                    })}
                                </div>
                                <h3 className="font-cinzel font-bold text-xl mb-4 text-white group-hover:text-brand-gold transition-colors duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-gray-400 mb-6">
                                    {feature.description}
                                </p>
                                <a
                                    href="#services"
                                    className="inline-flex items-center gap-2 font-semibold text-sm text-brand-bronze group-hover:text-brand-gold group-hover:gap-3 transition-all duration-300"
                                >
                                    View Details
                                    <span className="transition-transform group-hover:translate-x-1">→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
