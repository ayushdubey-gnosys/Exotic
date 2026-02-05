import React from 'react';
import { Link } from 'react-router-dom';
import { CarWashIcon, CarDetailingIcon, CeramicCoatingIcon, GrapheneCoatingIcon, PpfIcon, InteriorCleaningIcon } from './icons';

const services = [
    {
        icon: <CeramicCoatingIcon className="h-16 w-16" />,
        name: "Exo Armour-Ceramic Coating",
        description: "Ultimate multi-layer ceramic protection with 9H hardness for maximum paint preservation and showroom finish",
        features: ["9H Hardness", "Multi-Layer Protection", "5-7 Years Durability"],
        link: "/services/ceramic-coating",
        image: "/ProductImages/EXO ARMOUR-CERAMIC COATING/Copy of ARMOUR.png"
    },
    {
        icon: <GrapheneCoatingIcon className="h-16 w-16" />,
        name: "Nano Graphene",
        description: "Next-generation graphene-infused coating for superior heat dissipation and enhanced gloss",
        features: ["Heat Resistant", "Self-Healing", "5-10 Years Protection"],
        link: "/services/graphene-coating",
        image: "/ProductImages/NANO GRAPHENE/NANO GRAPHENE.png"
    },
    {
        icon: <CeramicCoatingIcon className="h-16 w-16" />,
        name: "Satin Coating",
        description: "Premium satin finish coating for a unique matte appearance with excellent protection",
        features: ["Matte Finish", "Stain Resistant", "Premium Aesthetics"],
        link: "/services/satin-coating",
        image: "/ProductImages/SATIN COATING/Copy of SATIN.png"
    },
    {
        icon: <CeramicCoatingIcon className="h-16 w-16" />,
        name: "Glass Coating",
        description: "Advanced glass coating technology with crystal clear protection and hydrophobic properties",
        features: ["Crystal Clear", "Hydrophobic", "UV Protection"],
        link: "/services/glass-coating",
        image: "/ProductImages/GLASS COATING/Copy of GLASS.png"
    },
    {
        icon: <CarWashIcon className="h-16 w-16" />,
        name: "Car Wash",
        description: "Professional car washing with pH balanced formula for safe and scratch-free cleaning",
        features: ["pH Balanced", "Safe Formula", "Scratch-Free"],
        link: "/services/car-wash",
        image: "/ProductImages/Car Wash/car-wash-detailing-station (2).jpg"
    },
    {
        icon: <InteriorCleaningIcon className="h-16 w-16" />,
        name: "Interior Deep Cleaning",
        description: "Comprehensive interior cleaning including leather care, fabric cleaning, and odor removal",
        features: ["Deep Clean", "Leather Care", "Odor Removal"],
        link: "/services/interior-cleaning",
        image: "/ProductImages/Interior Deep Cleaning/close-up-car-care-process.jpg"
    },
    {
        icon: <PpfIcon className="h-16 w-16" />,
        name: "Paint Protection Film",
        description: "Self-healing PPF that protects against rock chips, scratches, and environmental damage",
        features: ["Self-Healing", "Invisible Protection", "10 Year Warranty"],
        link: "/services/ppf",
        image: "/ProductImages/Paint Protection Film/DBHE.png"
    },
    {
        icon: <CarDetailingIcon className="h-16 w-16" />,
        name: "Car Customisation",
        description: "Complete car customisation including audio upgrades, interior enhancements, body kits and electronics",
        features: ["Audio Upgrades", "Interior & Exterior", "Body Kits"],
        link: "/services/car-customisation",
        image: "/hero/02.png"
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
                            <div className="relative h-full bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl transition-all duration-500 hover:border-brand-gold/50 hover:transform hover:scale-105 overflow-hidden">
                                {/* Product Image */}
                                <div className="relative h-40 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-3 left-3">
                                        {React.cloneElement(service.icon, {
                                            className: 'h-10 w-10 text-brand-gold'
                                        })}
                                    </div>
                                </div>

                                <div className="p-5">
                                    <h3 className="font-cinzel font-bold text-lg mb-2 text-white group-hover:text-brand-gold transition-colors duration-300">
                                        {service.name}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-gray-400 mb-4">
                                        {service.description}
                                    </p>
                                    <div className="space-y-1.5 mb-4">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-xs text-brand-bronze">
                                                <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <Link
                                        to={service.link}
                                        className="inline-flex items-center gap-2 font-semibold text-xs text-brand-bronze group-hover:text-brand-gold group-hover:gap-3 transition-all duration-300"
                                    >
                                        Read More
                                        <span className="transition-transform group-hover:translate-x-1">→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;
