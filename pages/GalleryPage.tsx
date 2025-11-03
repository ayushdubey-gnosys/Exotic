import React from 'react';
import Gallery from '../components/Gallery';
import ProjectShowcase from '../components/ProjectShowcase';
import VideoSection from '../components/VideoSection';

const GalleryPage: React.FC = () => {
  return (
    <>
      <div className="pt-24 pb-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-4">
            Our <span className="text-brand-gold">Gallery</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our stunning portfolio of premium car detailing work
          </p>
        </div>
      </div>
      <Gallery />
      <ProjectShowcase />
      <VideoSection />
    </>
  );
};

export default GalleryPage;
