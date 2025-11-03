import React from 'react';

const statsData = [
    { value: "10K+", label: "VEHICLES SERVICED" },
    { value: "4.9+", label: "CUSTOMER RATING" },
    { value: "250+", label: "CORPORATE CLIENTS" },
    { value: "98%", label: "CLIENT RETENTION" },
];

const Stats: React.FC = () => {
    return (
        <section className="relative bg-black border-y border-brand-bronze/20">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-bronze/5 via-brand-gold/3 to-brand-bronze/5"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center py-16">
                    {statsData.map((stat, index) => (
                        <div key={index} className="group">
                            <p className="text-4xl lg:text-5xl font-cinzel font-bold text-brand-gold group-hover:text-brand-bronze transition-colors">{stat.value}</p>
                            <p className="text-sm font-semibold tracking-wider mt-2 text-brand-light-gray">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;