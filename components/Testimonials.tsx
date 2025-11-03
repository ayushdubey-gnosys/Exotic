import React, { useState, useEffect, useRef } from 'react';
import { CarIcon, StarIcon } from './icons';

const testimonials = [
  {
    quote: "The ceramic coating service exceeded my expectations! My car's paint looks absolutely stunning and the protection is incredible. Best investment for my vehicle.",
    author: "Rajesh Kumar",
    title: "BMW 7 Series Owner",
    avatar: "https://picsum.photos/seed/avatar1/100/100",
    rating: 5
  },
  {
    quote: "Professional service from start to finish. The PPF installation was flawless and the team was extremely knowledgeable. My Porsche looks brand new!",
    author: "Priya Sharma",
    title: "Porsche 911 Owner",
    avatar: "https://picsum.photos/seed/avatar2/100/100",
    rating: 5
  },
  {
    quote: "Outstanding detailing work! They transformed my car completely. Every detail was perfect and the results lasted for months. Highly recommend!",
    author: "Arjun Patel",
    title: "Audi R8 Owner",
    avatar: "https://picsum.photos/seed/avatar3/100/100",
    rating: 5
  },
  {
    quote: "The graphene coating is absolutely worth it. Water beads off like magic and the shine is unbelievable. Professional team and excellent service!",
    author: "Sanjay Mehta",
    title: "Mercedes S-Class Owner",
    avatar: "https://picsum.photos/seed/avatar4/100/100",
    rating: 5
  },
  {
    quote: "Best car care service in the city! The interior protection treatment made my leather seats look and feel amazing. Very satisfied with the results.",
    author: "Neha Kapoor",
    title: "Range Rover Owner",
    avatar: "https://picsum.photos/seed/avatar5/100/100",
    rating: 5
  },
  {
    quote: "The maintenance wash subscription is fantastic value. My car always looks pristine and the team is always punctual and professional.",
    author: "Vikram Singh",
    title: "Jaguar XF Owner",
    avatar: "https://picsum.photos/seed/avatar6/100/100",
    rating: 5
  },
  {
    quote: "Exceptional paint correction service! They removed years of swirl marks and scratches. My Ferrari looks better than when I bought it new.",
    author: "Amit Desai",
    title: "Ferrari 488 Owner",
    avatar: "https://picsum.photos/seed/avatar7/100/100",
    rating: 5
  },
  {
    quote: "The attention to detail is remarkable. Every corner of my car was meticulously cleaned and protected. True professionals at their craft!",
    author: "Kavita Reddy",
    title: "Tesla Model S Owner",
    avatar: "https://picsum.photos/seed/avatar8/100/100",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
    const [isPaused, setIsPaused] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationFrameId: number;
        let scrollPosition = 0;

        const scroll = () => {
            if (!isPaused && scrollContainer) {
                scrollPosition += 0.5;

                const maxScroll = scrollContainer.scrollWidth / 2;
                if (scrollPosition >= maxScroll) {
                    scrollPosition = 0;
                }

                scrollContainer.scrollLeft = scrollPosition;
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [isPaused]);

    return (
        <section className="py-20 sm:py-24 lg:py-32 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            Client Testimonials
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Trusted by <span className="text-brand-gold">Car Enthusiasts</span>
                    </h2>
                    <p className="mt-4 text-gray-400">
                        See what our satisfied clients have to say
                    </p>
                </div>

                {/* Auto-scrolling carousel */}
                <div
                    ref={scrollRef}
                    className="overflow-hidden"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="flex gap-6" style={{ width: 'max-content' }}>
                        {/* Duplicate testimonials for infinite scroll */}
                        {[...testimonials, ...testimonials].map((testimonial, index) => (
                            <div
                                key={index}
                                className="w-[400px] flex-shrink-0 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 p-8 rounded-2xl transition-all duration-300 hover:border-brand-gold/50 hover:shadow-lg hover:shadow-brand-gold/10"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex gap-1 text-brand-gold">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <StarIcon key={i} className="h-5 w-5 fill-current" />
                                        ))}
                                    </div>
                                    <svg className="w-10 h-10 text-brand-gold/20" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                                    </svg>
                                </div>

                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    {testimonial.quote}
                                </p>

                                <div className="flex items-center gap-4 pt-4 border-t border-brand-bronze/20">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.author}
                                        className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold/30"
                                    />
                                    <div>
                                        <p className="font-cinzel font-bold text-white">{testimonial.author}</p>
                                        <p className="text-sm text-brand-bronze">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="text-center text-sm text-gray-500 mt-8">
                    Hover over cards to pause scrolling
                </p>
            </div>
        </section>
    );
};

export default Testimonials;