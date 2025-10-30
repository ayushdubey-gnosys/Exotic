import React, { useState, useEffect, useRef } from 'react';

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
  const studiosCount = useCountUp(125);
  const carsCount = useCountUp(25);

  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-6">
                <span className="border-b-4 border-brand-gold pb-2">INDIA'S BEST CAR</span> DETAILING COMPANY
            </h2>
            <p className="text-brand-light-gray mb-12">
                At Exotic Car Detailing Studio, we get cars! While it is our core business to provide high-end detailing and car paint protection services in India, at our core, we remain a bunch of car nerds with a passion for all things automobile. We get it when you say things do not look good until they are perfect; whether it is our shoes, clothes or car!
            </p>
            
            <div className="grid md:grid-cols-2 gap-12 text-left items-center">
                <div>
                    <div className="mb-8">
                        <p ref={studiosCount.ref} className="text-6xl font-cinzel font-bold text-brand-gold">{studiosCount.count}+</p>
                        <p className="text-xl text-white mt-1">Studios In India and Abroad</p>
                    </div>
                     <div>
                        <p ref={carsCount.ref} className="text-6xl font-cinzel font-bold text-brand-gold">{carsCount.count} Lakh+</p>
                        <p className="text-xl text-white mt-1">Cars Detailed</p>
                    </div>
                </div>
                 <div>
                    <p className="text-brand-light-gray mb-6">
                        Started in 2006 as a single studio, our family of studios has now expanded to multiple cities in India and abroad, making it one of the oldest & most trusted brands in car paint protection in India.
                    </p>
                     <p className="text-brand-light-gray">
                        Our studio has spearheaded the Detailing & Car Paint Protection industry with our services and products such as CrystalShield Ceramic Coating and Graphene ceramic coatings and Aegis Paint Protection Film (PPF).
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;