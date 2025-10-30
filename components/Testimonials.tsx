import React from 'react';
import { CarIcon, StarIcon } from './icons';

const testimonials = [
  {
    quote: "We fully trust Exotic Car Detailing Studio with our collection. They maintain high standards and provide consistent, concours-level service. Their expertise is unmatched.",
    author: "James Wilson",
    title: "Private Collector",
    avatar: "https://picsum.photos/seed/avatar1/100/100"
  },
  {
    quote: "The booking process was simple and smooth. Their team was super friendly and professional throughout the service. It's rare to find this level of quality and care.",
    author: "Aisha Mohammed",
    title: "Enthusiast",
    avatar: "https://picsum.photos/seed/avatar2/100/100"
  },
  {
    quote: "Outstanding detailing service! My car looks better than new. The attention to detail was incredible, and the team was very professional. I'll definitely be coming back.",
    author: "Michael Turner",
    title: "Supercar Owner",
    avatar: "https://picsum.photos/seed/avatar3/100/100"
  }
];

const Testimonials: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <div className="flex items-center justify-center gap-3 text-brand-gold mb-4">
                        <CarIcon className="h-5 w-5"/>
                        <span className="font-semibold text-sm tracking-widest">CLIENT FEEDBACK</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
                        TRUSTED BY COLLECTORS & ENTHUSIASTS
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-brand-gray p-8 rounded-lg animate-fade-in-up transition-all duration-300 hover:shadow-2xl hover:shadow-brand-gold/10 hover:-translate-y-2" style={{animationDelay: `${index * 0.15}s`}}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex text-brand-gold">
                                    <StarIcon className="h-5 w-5" /><StarIcon className="h-5 w-5" /><StarIcon className="h-5 w-5" /><StarIcon className="h-5 w-5" /><StarIcon className="h-5 w-5" />
                                </div>
                                <span className="text-6xl font-cinzel font-bold text-white/10 -mt-4">,,</span>
                            </div>
                            <p className="text-brand-light-gray mb-6">"{testimonial.quote}"</p>
                            <div className="flex items-center">
                                <img src={testimonial.avatar} alt={testimonial.author} className="h-12 w-12 rounded-full object-cover"/>
                                <div className="ml-4">
                                    <p className="font-semibold text-white">{testimonial.author}</p>
                                    <p className="text-sm text-brand-light-gray">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;