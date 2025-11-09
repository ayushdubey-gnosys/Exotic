import React from 'react';
import SEO from '../components/SEO';
import Gallery from '../components/Gallery';
import ProjectShowcase from '../components/ProjectShowcase';
import VideoSection from '../components/VideoSection';

const GalleryPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Gallery - Our Work"
        description="View our portfolio of premium car detailing, ceramic coating, and PPF installations on exotic and luxury vehicles. Browse photos and videos of our completed projects and transformations at Exotic Car Detailing Studio."
        keywords="car detailing gallery, ceramic coating photos, PPF installation videos, luxury car detailing showcase, before after car detailing, exotic car transformation"
        url="https://exoticcarstudio.com/gallery"
      />
      <div className="pt-20">
        <Gallery />
        <ProjectShowcase />
        <VideoSection />
      </div>
    </>
  );
};

export default GalleryPage;
