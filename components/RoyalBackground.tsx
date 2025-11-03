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

      <style jsx>{`
        @keyframes breathing {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.8;
          }
          33% { 
            transform: scale(1.25) translate(20px, 15px);
            opacity: 1;
          }
          66% { 
            transform: scale(1.1) translate(-10px, 20px);
            opacity: 0.9;
          }
        }
        
        @keyframes breathing-slow {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.7;
          }
          40% { 
            transform: scale(1.3) translate(-25px, -20px);
            opacity: 0.95;
          }
          70% { 
            transform: scale(1.15) translate(15px, -10px);
            opacity: 0.85;
          }
        }
        
        @keyframes breathing-slower {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.75;
          }
          45% { 
            transform: scale(1.28) translate(18px, -22px);
            opacity: 0.98;
          }
          75% { 
            transform: scale(1.12) translate(-12px, 15px);
            opacity: 0.88;
          }
        }
        
        @keyframes breathing-delay {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.65;
          }
          50% { 
            transform: scale(1.22) translate(-18px, 18px);
            opacity: 0.92;
          }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
        
        @keyframes shimmer-delay {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.75; }
        }
        
        @keyframes shimmer-slow {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.85; }
        }
        
        @keyframes shimmer-slower {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.7; }
        }
        
        .animate-breathing {
          animation: breathing 10s ease-in-out infinite;
        }
        
        .animate-breathing-slow {
          animation: breathing-slow 14s ease-in-out infinite;
        }
        
        .animate-breathing-slower {
          animation: breathing-slower 16s ease-in-out infinite;
        }
        
        .animate-breathing-delay {
          animation: breathing-delay 12s ease-in-out infinite 2s;
        }
        
        .animate-shimmer {
          animation: shimmer 5s ease-in-out infinite;
        }
        
        .animate-shimmer-delay {
          animation: shimmer-delay 6s ease-in-out infinite 1.5s;
        }
        
        .animate-shimmer-slow {
          animation: shimmer-slow 7s ease-in-out infinite 3s;
        }
        
        .animate-shimmer-slower {
          animation: shimmer-slower 8s ease-in-out infinite 4s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-20px) translateX(10px);
          }
          66% {
            transform: translateY(10px) translateX(-10px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }

        @keyframes float-slower {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(25px) translateX(-15px);
          }
        }

        @keyframes float-delay {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-25px) translateX(-20px);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }

        .animate-float-slower {
          animation: float-slower 15s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float-delay 10s ease-in-out infinite 2s;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
};

export default RoyalBackground;
