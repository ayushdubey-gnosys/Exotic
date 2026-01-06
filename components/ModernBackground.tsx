import React from 'react';

const ModernBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />

      {/* Animated gradient mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/10 animate-mesh-1" />
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-gold/10 via-transparent to-brand-bronze/10 animate-mesh-2" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-[10%] w-1 h-1 bg-brand-gold/40 rounded-full animate-float-particle-1" />
        <div className="absolute top-[40%] left-[30%] w-1 h-1 bg-brand-bronze/40 rounded-full animate-float-particle-2" />
        <div className="absolute top-[60%] left-[50%] w-1 h-1 bg-brand-gold/40 rounded-full animate-float-particle-3" />
        <div className="absolute top-[30%] right-[20%] w-1 h-1 bg-brand-bronze/40 rounded-full animate-float-particle-4" />
        <div className="absolute top-[70%] right-[40%] w-1 h-1 bg-brand-gold/40 rounded-full animate-float-particle-5" />
        <div className="absolute top-[50%] right-[10%] w-1 h-1 bg-brand-bronze/40 rounded-full animate-float-particle-6" />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_black_100%)] opacity-50" />
    </div>
  );
};

export default ModernBackground;
