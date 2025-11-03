import React from 'react';
import { CarIcon, UserIcon, CalendarIcon } from './icons';

const blogPosts = [
    {
        category: "Vehicle Care",
        image: "https://picsum.photos/seed/blog1/600/400",
        author: "Admin",
        date: "April 18, 2025",
        title: "Complete Vehicle Maintenance Guide For Beginners",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras eget bibendum enim, eu..."
    },
    {
        category: "Car Detailing",
        image: "https://picsum.photos/seed/blog2/600/400",
        author: "Admin",
        date: "April 18, 2025",
        title: "Tips To Keep Your Car Glass Spotless",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras eget bibendum enim, eu..."
    },
    {
        category: "Auto Repair",
        image: "https://picsum.photos/seed/blog3/600/400",
        author: "Admin",
        date: "April 18, 2025",
        title: "Headlight Restoration Steps You Can Do Yourself",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras eget bibendum enim, eu..."
    }
];

const Blog: React.FC = () => {
    return (
        <section id="blog" className="py-20 sm:py-24 lg:py-32 bg-brand-gray">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <div className="flex items-center justify-center gap-3 text-brand-gold mb-4">
                        <CarIcon className="h-5 w-5"/>
                        <span className="font-semibold text-sm tracking-widest">LATEST BLOG POST</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
                        BOOST VEHICLE PERFORMANCE WITH OUR LATEST INSIGHTS
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <div key={index} className="bg-brand-dark rounded-lg overflow-hidden animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                            <div className="relative">
                                <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
                                <span className="absolute top-4 left-4 bg-brand-gold text-black text-xs font-semibold px-2 py-1 rounded">{post.category}</span>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center text-sm text-brand-light-gray mb-4 gap-4">
                                    <div className="flex items-center gap-2">
                                        <UserIcon className="h-4 w-4" />
                                        <span>{post.author}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CalendarIcon className="h-4 w-4" />
                                        <span>{post.date}</span>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 hover:text-brand-gold transition-colors">
                                    <a href="#">{post.title}</a>
                                </h3>
                                <p className="text-brand-light-gray text-sm mb-4">{post.excerpt}</p>
                                <a href="#" className="font-semibold text-brand-gold">Read More →</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;