import React from 'react';
import { TechnicianIcon, RocketIcon, WrenchIcon, CarFleetIcon } from './icons';

const featureData = [
    {
        icon: <TechnicianIcon className="h-8 w-8" />,
        title: "MASTER DETAILRS",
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
        <section className="bg-brand-dark relative -mt-16 z-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {featureData.map((feature, index) => (
                        <div key={index} className={`p-8 ${index === 0 ? 'bg-brand-gold text-black' : 'bg-brand-gray text-white'}`}>
                            <div className="flex items-center gap-4">
                                {React.cloneElement(feature.icon, { className: `h-10 w-10 ${index === 0 ? 'text-black' : 'text-brand-gold'}` })}
                                <div>
                                    <h3 className="font-bold font-cinzel">{feature.title}</h3>
                                </div>
                            </div>
                            <p className={`mt-4 text-sm ${index === 0 ? 'text-black/80' : 'text-brand-light-gray'}`}>{feature.description}</p>
                            <a href="#" className={`mt-4 inline-block font-semibold text-sm ${index === 0 ? 'text-black' : 'text-brand-gold'}`}>Read More →</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;