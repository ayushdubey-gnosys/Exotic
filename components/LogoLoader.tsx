import React from 'react';

const LogoLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      {/* Logo Container */}
      <div className="relative flex flex-col items-center">
        {/* Logo with integrated spinner */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Spinning Ring - centered with logo */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-gold border-r-brand-bronze animate-spin" />

          {/* Logo Circle */}
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 backdrop-blur-sm border border-brand-bronze/30 flex items-center justify-center shadow-lg shadow-brand-gold/20">
            <img
              src="/logo.png"
              alt="Exotic Cars"
              className="w-16 h-16 object-contain"
              onError={(e) => {
                // Fallback to text if logo fails
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
                if (fallback) (fallback as HTMLElement).style.display = 'block';
              }}
            />
            <div className="logo-fallback hidden text-2xl font-cinzel font-bold text-brand-gold">
              EC
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mt-8 text-center">
          <p className="text-brand-gold font-medium animate-pulse">Loading...</p>
        </div>
      </div>
    </div>
  );
};

export default LogoLoader;
