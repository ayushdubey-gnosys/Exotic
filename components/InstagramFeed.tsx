import React from 'react';
import { InstagramIcon } from './icons';

const INSTAGRAM_URL = 'https://www.instagram.com/exoticcardetailingstudiohq/';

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
                <div className="text-center max-w-4xl mx-auto mb-8">
                     <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-4">
                        CONNECT ON <span className="text-brand-gold">INSTAGRAM</span>
                    </h2>
                    <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-brand-bronze hover:text-brand-gold transition-colors text-lg font-semibold"
                    >
                        <InstagramIcon className="h-6 w-6" />
                        @exoticcardetailingstudiohq
                    </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 mb-8">
                    {feedItems.map((item, index) => (
                        <a
                            key={index}
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group overflow-hidden aspect-square animate-fade-in-up block"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                           <img src={item.image} alt={`Instagram post ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                               <InstagramIcon className="h-12 w-12 text-white" />
                           </div>
                        </a>
                    ))}
                </div>
                <div className="text-center">
                    <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                        <InstagramIcon className="h-5 w-5" />
                        Follow Us on Instagram
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;