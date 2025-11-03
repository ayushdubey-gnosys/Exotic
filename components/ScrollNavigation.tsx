import React, { useState, useEffect } from 'react';

const ScrollNavigation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.pageYOffset / windowHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-8 right-6 md:right-8 z-50">
          {/* Single elegant scroll button */}
          <button
            onClick={scrollToTop}
            className="group relative p-4 bg-gradient-to-br from-zinc-900/90 to-black/90 backdrop-blur-xl border border-brand-gold/30 rounded-2xl transition-all duration-300 hover:scale-105 hover:border-brand-gold hover:shadow-2xl hover:shadow-brand-gold/30"
            aria-label="Scroll to top"
          >
            {/* Progress ring */}
            <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="calc(50% - 4px)"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-brand-bronze/20"
              />
              <circle
                cx="50%"
                cy="50%"
                r="calc(50% - 4px)"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - scrollProgress / 100)}`}
                className="text-brand-gold transition-all duration-300"
                strokeLinecap="round"
              />
            </svg>
            
            {/* Icon */}
            <svg
              className="w-6 h-6 text-brand-gold transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 relative z-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
            
            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-zinc-900 px-3 py-1.5 rounded-lg border border-brand-gold/30 whitespace-nowrap">
                <span className="text-xs text-brand-gold font-semibold">Back to top</span>
              </div>
            </div>
          </button>
        </div>
      )}
    </>
  );
};

export default ScrollNavigation;
