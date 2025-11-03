import React from 'react';
import Blog from '../components/Blog';
import InstagramFeed from '../components/InstagramFeed';

const BlogPage: React.FC = () => {
  return (
    <>
      <div className="pt-24 pb-12 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-4">
            Latest <span className="text-brand-gold">Insights</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Expert tips, guides, and news from the world of car detailing
          </p>
        </div>
      </div>
      <Blog />
      <InstagramFeed />
    </>
  );
};

export default BlogPage;
