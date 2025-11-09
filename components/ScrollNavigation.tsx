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

  const circumference = 2 * Math.PI * 24;
  const offset = circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-8 right-6 md:right-8 z-50">
          {/* Elegant scroll button with progress */}
          <button
            onClick={scrollToTop}
            className="group relative w-14 h-14 bg-gradient-to-br from-zinc-900/95 to-zinc-800/95 backdrop-blur-xl border-2 border-brand-bronze/40 rounded-full transition-all duration-300 hover:scale-110 hover:border-brand-gold hover:shadow-xl hover:shadow-brand-gold/30 flex items-center justify-center"
            aria-label="Scroll to top"
          >
            {/* Progress ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                className="text-brand-bronze/20"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="text-brand-gold transition-all duration-300"
                strokeLinecap="round"
              />
            </svg>

            {/* Icon */}
            <svg
              className="w-5 h-5 text-brand-gold transition-all duration-300 group-hover:-translate-y-0.5 relative z-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 15l7-7 7 7"
              />
            </svg>

            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-zinc-900/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-brand-gold/30 whitespace-nowrap">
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
