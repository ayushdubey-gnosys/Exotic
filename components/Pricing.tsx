import React from 'react';
import { Link } from 'react-router-dom';
import { CarIcon, CheckIcon, ArrowRightIcon } from './icons';

const pricingPlans = [
    {
        name: "BASIC",
        description: "Single time process for essential protection.",
        features: [
            "Single Time Process",
            "Advanced Paint Correction",
            "Exterior Application of Coating"
        ]
    },
    {
        name: "PREMIUM",
        subtitle: "3 Years Protection",
        description: "Complete protection package with annual service.",
        features: [
            "Every Year Full Process Repeat till 3rd Year",
            "Advanced Paint Correction",
            "Interior and Exterior Fiber Coating",
            "Glass Coating",
            "Free Layer on Insurance Claimed Part",
            "Interior Deep Cleaning Every Year"
        ]
    },
    {
        name: "ULTIMATE",
        subtitle: "5 Years Protection",
        description: "The ultimate package for maximum long-term protection.",
        features: [
            "Every Year Full Process Repeat till 5th Year",
            "Advanced Paint Correction",
            "Interior and Exterior Fiber Coating",
            "Glass Coating",
            "Free Layer on Insurance Claimed Part",
            "Interior Deep Cleaning Every Year"
        ]
    }
];

const Pricing: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <div className="flex items-center justify-center gap-3 text-brand-gold mb-4">
                        <CarIcon className="h-5 w-5"/>
                        <span className="font-semibold text-sm tracking-widest">PACKAGES</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-4">
                        CHOOSE YOUR LEVEL OF PERFECTION
                    </h2>
                    <p className="text-brand-light-gray">
                        We offer meticulously crafted packages to suit your vehicle's needs. Whether it's essential protection or complete long-term care, we have a solution.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pricingPlans.map((plan, index) => (
                        <div key={index} className="bg-brand-gray p-8 rounded-lg flex flex-col animate-fade-in-up transition-all duration-300 hover:shadow-2xl hover:shadow-brand-gold/10 hover:-translate-y-2" style={{animationDelay: `${index * 0.15}s`}}>
                            <div className="flex-grow">
                                <h3 className="text-2xl font-cinzel font-bold text-white mb-2">{plan.name}</h3>
                                {plan.subtitle && (
                                    <p className="text-brand-gold font-semibold mb-3">{plan.subtitle}</p>
                                )}
                                <p className="text-brand-light-gray mb-6">{plan.description}</p>
                                <ul className="space-y-3">
                                    {plan.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-start">
                                            <CheckIcon className="h-5 w-5 text-brand-gold mr-3 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8">
                                <Link
                                    to="/contact"
                                    className="w-full relative group overflow-hidden inline-flex items-center justify-center bg-brand-gold text-black font-semibold py-3 rounded-md hover:bg-brand-gold/80 transition-colors duration-300"
                                >
                                    <span className="transition-transform duration-300 group-hover:-translate-x-3">Get Quote</span>
                                    <ArrowRightIcon className="h-5 w-5 absolute right-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-4" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
