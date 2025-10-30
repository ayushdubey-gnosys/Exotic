import React, { useState, useEffect, useRef } from 'react';

const Newsletter: React.FC = () => {
    const [offsetY, setOffsetY] = useState(0);
    const ref = useRef<HTMLElement>(null);

    const handleScroll = () => {
        if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            // Start effect when the element is in view
            if (rect.top < window.innerHeight && rect.bottom >= 0) {
                 // Calculate a slower scroll speed for the background
                setOffsetY((window.scrollY - ref.current.offsetTop) * 0.2);
            }
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section ref={ref} className="relative py-20 sm:py-24 bg-fixed bg-center overflow-hidden" >
             <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://picsum.photos/seed/newsletter/1920/1080')",
                    transform: `translateY(${offsetY}px)`
                }}
            ></div>
            <div className="absolute inset-0 bg-brand-dark/80"></div>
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