import React, { useState, useEffect, useRef } from 'react';
import CarSilhouette from './CarSilhouette';

const useCountUp = (end: number, duration = 2000) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    let start = 0;
                    const endValue = end;
                    const increment = endValue / (duration / 16);
                    
                    const counter = () => {
                        start += increment;
                        if (start < endValue) {
                            setCount(Math.ceil(start));
                            requestAnimationFrame(counter);
                        } else {
                            setCount(endValue);
                        }
                    };
                    requestAnimationFrame(counter);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [end, duration]);

    return { count, ref };
};

const About: React.FC = () => {
  const studiosCount = useCountUp(7);
  const carsCount = useCountUp(100000);

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl text-brand-bronze">
        <CarSilhouette className="w-full h-auto opacity-5" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white tracking-tight mb-6">
                <span className="inline-block border-b-4 border-brand-bronze pb-2">INDIA'S BEST CAR</span>
                <br />
                <span className="text-brand-gold">DETAILING COMPANY</span>
            </h2>
            <p className="text-brand-light-gray text-lg mb-12 leading-relaxed">
                At Exotic Cars, we get cars! We're passionate automotive enthusiasts dedicated to providing premium car care products and services. From luxury fragrances to professional-grade detailing, we deliver excellence in every detail.
            </p>
            
            <div className="grid md:grid-cols-2 gap-12 text-left items-center">
                <div className="space-y-8">
                    <div className="p-6 bg-gradient-to-br from-brand-bronze/10 to-transparent border border-brand-bronze/20 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:border-brand-bronze/50 hover:transform hover:scale-105">
                        <p ref={studiosCount.ref} className="text-6xl font-cinzel font-bold text-brand-gold">
                            {studiosCount.count}+
                        </p>
                        <p className="text-xl text-white mt-2">Studios Across Gujarat</p>
                    </div>
                    <div className="p-6 bg-gradient-to-br from-brand-bronze/10 to-transparent border border-brand-bronze/20 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:border-brand-bronze/50 hover:transform hover:scale-105">
                        <p ref={carsCount.ref} className="text-6xl font-cinzel font-bold text-brand-gold">
                            {carsCount.count.toLocaleString('en-IN')}+
                        </p>
                        <p className="text-xl text-white mt-2">Happy Customers</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <p className="text-brand-light-gray leading-relaxed">
                        We specialize in premium car care products including our exclusive Exotic Perfume collection, professional-grade 500ml car care range, and advanced ceramic coating solutions.
                    </p>
                    <p className="text-brand-light-gray leading-relaxed">
                        Our commitment to quality means every product is designed for enthusiasts who demand showroom results. From luxury air fresheners to professional detailing chemicals and ceramic protection—we deliver excellence.
                    </p>
                    <a
                        href="#services"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                        View Our Services
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
