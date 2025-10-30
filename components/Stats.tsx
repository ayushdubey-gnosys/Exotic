import React from 'react';

const statsData = [
    { value: "10K+", label: "VEHICLES SERVICED" },
    { value: "4.9+", label: "CUSTOMER RATING" },
    { value: "250+", label: "CORPORATE CLIENTS" },
    { value: "98%", label: "CLIENT RETENTION" },
];

const Stats: React.FC = () => {
    return (
        <section className="bg-brand-gold">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-black text-center py-10">
                    {statsData.map((stat, index) => (
                        <div key={index}>
                            <p className="text-4xl lg:text-5xl font-cinzel font-bold">{stat.value}</p>
                            <p className="text-sm font-semibold tracking-wider mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;