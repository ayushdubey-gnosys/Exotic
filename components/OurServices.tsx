import React from 'react';
import { Link } from 'react-router-dom';
import { CarWashIcon, CarDetailingIcon, CeramicCoatingIcon, GrapheneCoatingIcon, PpfIcon, InteriorCleaningIcon } from './icons';

const services = [
    {
        icon: <CeramicCoatingIcon className="h-16 w-16" />,
        name: "Ceramic Coating",
        description: "Advanced nano-ceramic protection with 9H hardness and hydrophobic properties for lasting shine",
        features: ["9H Hardness", "UV Protection", "3-5 Years Durability"],
        link: "/services/ceramic-coating"
    },
    {
        icon: <PpfIcon className="h-16 w-16" />,
        name: "Paint Protection Film",
        description: "Self-healing PPF that protects against rock chips, scratches, and environmental damage",
        features: ["Self-Healing", "Invisible Protection", "10 Year Warranty"],
        link: "/services/ppf"
    },
    {
        icon: <CarDetailingIcon className="h-16 w-16" />,
        name: "Premium Detailing",
        description: "Complete interior and exterior detailing for showroom-quality finish",
        features: ["Deep Cleaning", "Paint Correction", "Protection"],
        link: "/services/premium-detailing"
    },
    {
        icon: <GrapheneCoatingIcon className="h-16 w-16" />,
        name: "Graphene Coating",
        description: "Next-gen graphene technology for superior heat resistance and durability",
        features: ["Heat Resistant", "Water Repellent", "Enhanced Gloss"],
        link: "/services/graphene-coating"
    },
    {
        icon: <InteriorCleaningIcon className="h-16 w-16" />,
        name: "Interior Protection",
        description: "Comprehensive interior cleaning and protection including leather, fabric, and trim",
        features: ["Deep Clean", "Leather Care", "Odor Removal"],
        link: "/services/interior-protection"
    },
    {
        icon: <CarWashIcon className="h-16 w-16" />,
        name: "Maintenance Wash",
        description: "Regular maintenance washing to preserve your car's finish and protection",
        features: ["pH Balanced", "Safe Formula", "Scratch-Free"],
        link: "/services/maintenance-wash"
    }
];

const OurServices: React.FC = () => {
    return (
        <section id="services" className="relative py-24">
            <div className="absolute inset-0">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            What We Offer
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Our <span className="text-brand-gold">Services</span>
                    </h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Professional car care services delivered by certified experts
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
                            <div className="relative h-full p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl transition-all duration-500 hover:border-brand-gold/50 hover:transform hover:scale-105">
                                <div className="mb-6">
                                    {React.cloneElement(service.icon, {
                                        className: 'h-14 w-14 text-brand-gold transition-all duration-500 group-hover:scale-110'
                                    })}
                                </div>
                                <h3 className="font-cinzel font-bold text-2xl mb-4 text-white group-hover:text-brand-gold transition-colors duration-300">
                                    {service.name}
                                </h3>
                                <p className="text-sm leading-relaxed text-gray-400 mb-6">
                                    {service.description}
                                </p>
                                <div className="space-y-2">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-sm text-brand-bronze">
                                            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    to={service.link}
                                    className="mt-6 inline-flex items-center gap-2 font-semibold text-sm text-brand-bronze group-hover:text-brand-gold group-hover:gap-3 transition-all duration-300"
                                >
                                    Learn More
                                    <span className="transition-transform group-hover:translate-x-1">→</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;