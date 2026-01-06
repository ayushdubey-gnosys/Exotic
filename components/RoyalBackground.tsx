import React from 'react';

const RoyalBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Rich dark base */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 opacity-100" />
      
      {/* Elegant damask pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 10 L55 25 L70 25 L58 35 L63 50 L50 40 L37 50 L42 35 L30 25 L45 25 Z' fill='%23d4af37' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px'
        }}
      />
      
      {/* Enhanced breathing orbs - very subtle */}
      <div className="absolute top-[15%] left-[20%] w-[600px] h-[600px] bg-gradient-radial from-brand-bronze/8 via-brand-bronze/3 to-transparent rounded-full blur-[120px] animate-breathing" />
      <div className="absolute top-[30%] right-[15%] w-[700px] h-[700px] bg-gradient-radial from-brand-gold/6 via-brand-gold/2 to-transparent rounded-full blur-[140px] animate-breathing-slow" />
      <div className="absolute bottom-[20%] left-[40%] w-[550px] h-[550px] bg-gradient-radial from-brand-bronze/7 via-brand-bronze/2 to-transparent rounded-full blur-[130px] animate-breathing-slower" />
      <div className="absolute top-[60%] right-[35%] w-[500px] h-[500px] bg-gradient-radial from-brand-gold/5 via-brand-gold/2 to-transparent rounded-full blur-[120px] animate-breathing-delay" />
      
      {/* Elegant vertical light rays */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-[15%] w-[2px] h-full bg-gradient-to-b from-transparent via-brand-bronze/15 to-transparent animate-shimmer" />
        <div className="absolute top-0 right-[25%] w-[1px] h-full bg-gradient-to-b from-transparent via-brand-gold/12 to-transparent animate-shimmer-delay" />
        <div className="absolute top-0 left-[60%] w-[2px] h-full bg-gradient-to-b from-transparent via-brand-bronze/15 to-transparent animate-shimmer-slow" />
        <div className="absolute top-0 right-[45%] w-[1px] h-full bg-gradient-to-b from-transparent via-brand-gold/10 to-transparent animate-shimmer-slower" />
      </div>
      
      {/* Royal diagonal accent */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(135deg, transparent 48%, rgba(212, 175, 55, 0.6) 49%, rgba(212, 175, 55, 0.6) 51%, transparent 52%)`,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Dramatic vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60" />

      {/* Subtle floating geometric shapes - very subtle and elegant */}
      <div className="absolute top-[10%] right-[25%] w-32 h-32 rounded-full bg-gradient-to-br from-brand-bronze/8 to-transparent border border-brand-gold/15 animate-float-slow" />
      <div className="absolute top-[40%] left-[15%] w-28 h-28 rounded-2xl bg-gradient-to-br from-brand-gold/6 to-transparent border border-brand-bronze/12 rotate-45 animate-float" />
      <div className="absolute bottom-[25%] right-[35%] w-24 h-24 rounded-full bg-gradient-to-br from-brand-bronze/7 to-transparent border border-brand-gold/12 animate-float-slower" />
      <div className="absolute top-[60%] right-[15%] w-30 h-30 rounded-3xl bg-gradient-to-br from-brand-gold/5 to-transparent border border-brand-bronze/10 rotate-12 animate-float-delay" />
      <div className="absolute bottom-[35%] left-[30%] w-20 h-20 rounded-full bg-gradient-to-br from-brand-bronze/6 to-transparent border border-brand-gold/15 animate-float-slow" />
      <div className="absolute top-[25%] left-[55%] w-18 h-18 rounded-xl bg-gradient-to-br from-brand-gold/5 to-transparent border border-brand-bronze/10 rotate-[30deg] animate-float" />
    </div>
  );
};

export default RoyalBackground;
