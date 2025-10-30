import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import OurServices from './components/OurServices';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Process from './components/Process';
import Pricing from './components/Pricing';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <VideoSection />
        <OurServices />
        <Testimonials />
        <Pricing />
        <Process />
        <InstagramFeed />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;