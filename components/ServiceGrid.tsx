import React from 'react';

const services = [
    { name: 'SIGNATURE DETAIL', image: 'https://picsum.photos/seed/detail/600/800' },
    { name: 'INTERIOR RESTORATION', image: 'https://picsum.photos/seed/interior/600/800' },
    { name: 'PAINT CORRECTION', image: 'https://picsum.photos/seed/maintenance/600/800' },
    { name: 'ENGINE BAY DETAIL', image: 'https://picsum.photos/seed/engine/600/800' },
];

const ServiceGrid: React.FC = () => {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
                <div key={index} className="relative group h-96">
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${service.image})` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/60"></div>
                    <div className="relative h-full flex flex-col justify-end p-8 text-white">
                        <h3 className="text-2xl font-cinzel font-bold">{service.name}</h3>
                        <p className="mt-2 text-sm text-brand-light-gray max-w-xs">Our meticulous process restores and protects every surface of your vehicle.</p>
                        <a href="#" className="mt-4 font-semibold text-brand-gold">View Details →</a>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default ServiceGrid;