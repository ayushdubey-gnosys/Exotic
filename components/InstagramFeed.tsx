import React from 'react';
import { InstagramIcon } from './icons';

const feedItems = [
    { image: "https://picsum.photos/seed/insta1/600/600" },
    { image: "https://picsum.photos/seed/insta2/600/600" },
    { image: "https://picsum.photos/seed/insta3/600/600" },
    { image: "https://picsum.photos/seed/insta4/600/600" },
];

const InstagramFeed: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
                        CONNECT ON <span className="text-brand-gold">INSTAGRAM</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
                    {feedItems.map((item, index) => (
                        <div key={index} className="relative group overflow-hidden aspect-square animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                           <img src={item.image} alt={`Instagram post ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                               <InstagramIcon className="h-12 w-12 text-white" />
                           </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;