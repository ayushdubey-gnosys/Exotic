import React, { useState, useEffect } from 'react';

const ScrollNavigation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

      // Show button after scrolling down 300px
      setIsVisible(scrollTop > 300);

      // Calculate scroll progress (0-100)
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));
    };

    handleScroll(); // Initial call
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Calculate circle properties for progress ring
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-8 right-6 md:right-8 z-50">
          <button
            onClick={scrollToTop}
            className="group relative w-16 h-16 transition-all duration-500 hover:scale-110"
            aria-label="Scroll to top"
          >
            {/* Outer glow effect */}
            <div className="absolute inset-0 rounded-full bg-brand-gold/20 blur-xl group-hover:bg-brand-gold/40 transition-all duration-500 pointer-events-none" />

            {/* Main button container */}
            <div className="relative w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-black rounded-full border-2 border-brand-gold/60 group-hover:border-brand-gold shadow-2xl shadow-brand-gold/20 group-hover:shadow-brand-gold/50 transition-all duration-500">

              {/* Progress Ring SVG */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 64 64">
                {/* Background circle */}
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  className="text-brand-bronze/30"
                />
                {/* Progress circle */}
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="text-brand-gold transition-all duration-150 ease-out"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(155, 118, 83, 0.8))' }}
                />
              </svg>

              {/* Steering wheel hub - this is the only element with z-index */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-gold via-brand-bronze to-brand-gold rounded-full flex items-center justify-center group-hover:rotate-[-360deg] transition-all duration-700 shadow-inner">
                  {/* Racing stripes */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-0.5 h-full bg-black/30" />
                    <div className="absolute w-full h-0.5 bg-black/30" />
                  </div>

                  {/* Up arrow icon */}
                  <svg
                    className="w-5 h-5 text-black relative z-10 group-hover:-translate-y-0.5 transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </div>

                {/* Steering wheel spokes - rotates independently */}
                <div className="absolute w-10 h-10 group-hover:rotate-12 transition-all duration-500">
                  <div className="absolute top-0 left-1/2 w-0.5 h-2 bg-brand-gold/80 -translate-x-1/2" />
                  <div className="absolute bottom-0 left-1/2 w-0.5 h-2 bg-brand-gold/80 -translate-x-1/2" />
                  <div className="absolute left-0 top-1/2 w-2 h-0.5 bg-brand-gold/80 -translate-y-1/2" />
                  <div className="absolute right-0 top-1/2 w-2 h-0.5 bg-brand-gold/80 -translate-y-1/2" />
                </div>
              </div>

              {/* Racing checkered flag accent */}
              <div className="absolute -top-1 -right-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <div className="w-full h-full bg-brand-gold rounded-sm transform rotate-12 animate-pulse" />
              </div>
            </div>

            {/* Tooltip */}
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
              <div className="bg-gradient-to-r from-zinc-900 to-black backdrop-blur-sm px-4 py-2 rounded-lg border-2 border-brand-gold/50 shadow-xl shadow-brand-gold/20">
                <div className="flex items-center gap-2">
                  <svg className="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
                  </svg>
                  <span className="text-sm text-brand-gold font-bold tracking-wider">BACK TO TOP</span>
                </div>
              </div>
            </div>
          </button>
        </div>
      )}
    </>
  );
};

export default ScrollNavigation;
