import React from 'react';
import { CarWashIcon, CarDetailingIcon, CeramicCoatingIcon, GrapheneCoatingIcon, PpfIcon, InteriorCleaningIcon } from './icons';

const services = [
    { icon: <CarWashIcon className="h-16 w-16" />, name: "Vehicle Washing Services" },
    { icon: <CarDetailingIcon className="h-16 w-16" />, name: "Car Detailing Services" },
    { icon: <CeramicCoatingIcon className="h-16 w-16" />, name: "CrystalShield Ceramic Coating" },
    { icon: <GrapheneCoatingIcon className="h-16 w-16" />, name: "Graphene Ceramic Coating" },
    { icon: <PpfIcon className="h-16 w-16" />, name: "Aegis Paint Protection Film" },
    { icon: <InteriorCleaningIcon className="h-16 w-16" />, name: "Intensive Interior Cleaning" }
];

const OurServices: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 bg-brand-gray">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
                        <span className="border-b-4 border-brand-gold pb-2">OUR SER</span>VICES
                    </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="text-center flex flex-col items-center gap-4 group cursor-pointer">
                            <div className="p-6 border-2 border-gray-700 rounded-full group-hover:border-brand-gold group-hover:animate-subtle-float transition-colors duration-300">
                                {React.cloneElement(service.icon, { className: 'h-12 w-12 text-gray-400 group-hover:text-brand-gold transition-colors duration-300' })}
                            </div>
                            <h3 className="font-semibold text-white text-center mt-2 h-12 group-hover:text-brand-gold transition-colors">{service.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;