import React from 'react';
import { PlayIcon } from './icons';

const VideoSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
            7+ Years of Amazing Detailing Experience
          </h2>
          <p className="mt-4 text-brand-light-gray">
            We believe in a science-based approach to auto detailing. All our detailers are meticulously trained at the academy on the science and art of car detailing to provide the most expert Car Paint Protection in India. We take great pride in saying we are driven by value. Great services at fair prices.
          </p>
        </div>
        <div className="relative max-w-5xl mx-auto aspect-video group cursor-pointer animate-fade-in-up">
          <img src="https://images.unsplash.com/photo-1614200179396-2bdb7f30b2aa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Car Detailing Experience Video" className="w-full h-full object-cover rounded-xl shadow-2xl shadow-brand-gold/20 transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/40 rounded-xl group-hover:bg-black/60 transition-all duration-300"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-full group-hover:scale-110 transition-transform duration-300 animate-pulse">
              <PlayIcon className="w-12 h-12 text-white" />
            </div>
          </div>
           <div className="absolute bottom-6 left-6 right-6 bg-brand-dark/80 backdrop-blur-sm p-4 rounded-md text-center transition-all duration-300 opacity-100 group-hover:opacity-0 group-hover:-translate-y-2">
              <p className="text-white font-semibold font-cinzel text-lg tracking-wider">A STUDIO EXPERIENCE</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;