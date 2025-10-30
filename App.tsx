import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import OurServices from './components/OurServices';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Process from './components/Process';
import Pricing from './components/Pricing';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import ProjectShowcase from './components/ProjectShowcase';
import Blog from './components/Blog';

const App: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <VideoSection />
        <OurServices />
        <ProjectShowcase />
        <Testimonials />
        <Pricing />
        <Process />
        <InstagramFeed />
        <Blog />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;
