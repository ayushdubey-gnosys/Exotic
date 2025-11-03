import React from 'react';

const CarSilhouette: React.FC<{ className?: string }> = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 500 200" 
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 120 L80 120 C85 120 90 115 95 110 L120 85 L180 85 L220 110 C225 115 230 120 235 120 L450 120 C455 120 460 125 460 130 L460 150 C460 155 455 160 450 160 L50 160 C45 160 40 155 40 150 L40 130 C40 125 45 120 50 120 Z"
        fill="currentColor"
        opacity="0.15"
      />
      <ellipse cx="120" cy="160" rx="25" ry="8" fill="currentColor" opacity="0.2" />
      <ellipse cx="380" cy="160" rx="25" ry="8" fill="currentColor" opacity="0.2" />
    </svg>
  );
};

export default CarSilhouette;
