import React from 'react';
import { CarIcon, CheckIcon, ArrowRightIcon } from './icons';

const pricingPlans = [
    {
        name: "PROTECTION DETAIL",
        price: 499,
        description: "Ideal for new or well-maintained vehicles to protect their finish.",
        features: ["Multi-Stage Hand Wash", "Chemical Decontamination", "Light Interior Detail", "Tire & Wheel Deep Clean", "1-Year Graphene Sealant", "Glass Coating"]
    },
    {
        name: "ENHANCEMENT DETAIL",
        price: 1299,
        description: "A comprehensive service to restore gloss and remove minor imperfections.",
        features: ["All Protection Services", "Single-Stage Machine Polish", "Full Interior Deep Clean", "Leather Conditioning", "Engine Bay Detail", "3-Year Ceramic Coating"]
    },
    {
        name: "SIGNATURE DETAIL",
        price: 2499,
        description: "The ultimate package for a flawless, concours-level finish.",
        features: ["All Enhancement Services", "Multi-Stage Paint Correction", "Wheels-Off Ceramic Coat", "Full Interior Restoration", "Headlight Restoration", "5-Year Graphene Coating"]
    }
];

const Pricing: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <div className="flex items-center justify-center gap-3 text-brand-gold mb-4">
                        <CarIcon className="h-5 w-5"/>
                        <span className="font-semibold text-sm tracking-widest">BESPOKE PACKAGES</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-4">
                        CHOOSE YOUR LEVEL OF PERFECTION
                    </h2>
                    <p className="text-brand-light-gray">
                        We offer meticulously crafted packages to suit your vehicle's needs. Whether it's essential protection or a complete restoration, we have a solution.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pricingPlans.map((plan, index) => (
                        <div key={index} className="bg-brand-gray p-8 rounded-lg flex flex-col animate-fade-in-up transition-all duration-300 hover:shadow-2xl hover:shadow-brand-gold/10 hover:-translate-y-2" style={{animationDelay: `${index * 0.15}s`}}>
                            <div className="flex-grow">
                                <h3 className="text-2xl font-cinzel font-bold text-white">{plan.name}</h3>
                                <p className="text-5xl font-cinzel font-bold text-white my-4">
                                    <span className="text-lg text-brand-light-gray align-top">From </span>${plan.price}
                                </p>
                                <p className="text-brand-light-gray mb-6 h-12">{plan.description}</p>
                                <ul className="space-y-3">
                                    {plan.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-center">
                                            <CheckIcon className="h-5 w-5 text-brand-gold mr-3" />
                                            <span className="text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8">
                                <a href="#" className="w-full relative group overflow-hidden inline-flex items-center justify-center bg-brand-gold text-black font-semibold py-3 rounded-md hover:bg-brand-gold/80 transition-colors duration-300">
                                    <span className="transition-transform duration-300 group-hover:-translate-x-3">Book This Service</span>
                                    <ArrowRightIcon className="h-5 w-5 absolute right-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;