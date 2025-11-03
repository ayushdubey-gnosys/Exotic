import React from 'react';

const Newsletter: React.FC = () => {
    return (
        <section className="relative py-20 sm:py-24 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-black to-zinc-900"></div>
            <div className="absolute inset-0">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-cinzel font-bold text-white tracking-tight mb-4">
                        GET EXCLUSIVE OFFERS AND CAR TIPS
                    </h2>
                    <p className="text-brand-light-gray mb-8">
                        Join our newsletter to receive the latest updates, maintenance tips, and exclusive offers straight to your inbox. Stay ahead in car care and never miss a deal!
                    </p>
                    <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                        <input 
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-grow bg-white/10 border border-gray-600 rounded-md p-3 text-white placeholder-brand-light-gray focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all duration-300"
                        />
                        <button 
                            type="submit"
                            className="bg-brand-gold text-black font-semibold py-3 px-6 rounded-md hover:bg-brand-gold/80 transition-colors transform hover:scale-105"
                        >
                            Subscribe Now
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;