import React from 'react';
import Gallery from '../components/Gallery';
import ProjectShowcase from '../components/ProjectShowcase';
import VideoSection from '../components/VideoSection';

const GalleryPage: React.FC = () => {
  return (
    <div className="pt-20">
      <Gallery />
      <ProjectShowcase />
      <VideoSection />
    </div>
  );
};

export default GalleryPage;
