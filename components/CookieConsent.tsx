import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [showConsent, setShowConsent] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => {
        setShowConsent(true);
        setTimeout(() => setIsVisible(true), 100);
      }, 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
    setTimeout(() => setShowConsent(false), 300);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
    setTimeout(() => setShowConsent(false), 300);
  };

  if (!showConsent) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="relative bg-zinc-900/95 backdrop-blur-xl border border-brand-bronze/30 rounded-2xl p-6 shadow-2xl">
        {/* Accent border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-bronze via-brand-gold to-brand-bronze rounded-t-2xl" />

        {/* Cookie Icon */}
        <div className="mb-4">
          <svg
            className="w-8 h-8 text-brand-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
            />
          </svg>
        </div>

        <h3 className="text-lg font-cinzel font-bold text-white mb-2">
          Cookie Preferences
        </h3>

        <p className="text-sm text-gray-300 mb-4 leading-relaxed">
          We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            className="flex-1 px-4 py-2.5 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Accept
          </button>
          <button
            onClick={handleDecline}
            className="flex-1 px-4 py-2.5 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze text-white font-bold rounded-lg transition-all duration-300"
          >
            Decline
          </button>
        </div>

        <a
          href="/privacy-policy"
          className="block mt-3 text-xs text-center text-brand-bronze hover:text-brand-gold transition-colors duration-300"
        >
          Learn more about our privacy policy
        </a>
      </div>
    </div>
  );
};

export default CookieConsent;
