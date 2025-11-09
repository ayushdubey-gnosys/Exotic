import React from 'react';
import { CarIcon, CheckIcon, ArrowRightIcon } from './icons';
import { useBookingModal } from '../contexts/BookingModalContext';

const pricingPlans = [
    {
        name: "ESSENTIAL CARE",
        price: 2999,
        description: "Perfect starter package for maintaining your vehicle's appearance.",
        features: ["Premium Wash & Wax", "Interior Vacuum & Wipe", "Tire Shine Application", "Glass Cleaning", "1 Exotic Air Freshener", "Basic Protection"]
    },
    {
        name: "PREMIUM PROTECTION",
        price: 8999,
        description: "Comprehensive protection package with ceramic coating.",
        features: ["Complete Detailing", "Paint Decontamination", "Single-Stage Polish", "1-Year Ceramic Coating", "Interior Deep Clean", "Leather Treatment", "2 Exotic Products"]
    },
    {
        name: "ULTIMATE LUXURY",
        price: 18999,
        description: "The ultimate package for show-car finish and maximum protection.",
        features: ["Multi-Stage Correction", "5-Year Ceramic Coating", "PPF Installation", "Complete Interior Detail", "Engine Bay Detailing", "Premium Product Bundle", "Lifetime Support"]
    }
];

const Pricing: React.FC = () => {
    const { openModal } = useBookingModal();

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
                                    <span className="text-lg text-brand-light-gray align-top">₹</span>{plan.price}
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
                                <button
                                    onClick={() => openModal(plan.name)}
                                    className="w-full relative group overflow-hidden inline-flex items-center justify-center bg-brand-gold text-black font-semibold py-3 rounded-md hover:bg-brand-gold/80 transition-colors duration-300"
                                >
                                    <span className="transition-transform duration-300 group-hover:-translate-x-3">Book This Service</span>
                                    <ArrowRightIcon className="h-5 w-5 absolute right-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;