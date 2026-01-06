/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
      colors: {
        'brand-gold': '#9B7653',
        'brand-bronze': '#8B6F47',
        'brand-silver': '#B8B8B8',
        'brand-dark': '#0A0A0A',
        'brand-gray': '#1A1A1A',
        'brand-light-gray': '#A8A8A8',
        'brand-red': '#DC2626',
        // Warranty/Admin Theme Colors
        'brand-teal': '#5dc3c7',
        'brand-teal-dark': '#4a9fa3',
        'brand-navy': '#0a0f1a',
        'brand-navy-light': '#1a1f2a',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'ken-burns': 'kenburns 20s ease-out forwards',
        'subtle-float': 'subtle-float 4s ease-in-out infinite',
        'reveal-text': 'reveal-text 1s cubic-bezier(0.77, 0, 0.175, 1) forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-down': 'slideDown 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'bounce-in': 'bounceIn 1s ease-out forwards',
        // ModernBackground animations
        'mesh-1': 'mesh-1 20s ease-in-out infinite',
        'mesh-2': 'mesh-2 25s ease-in-out infinite',
        'float-particle-1': 'float-particle-1 15s ease-in-out infinite',
        'float-particle-2': 'float-particle-2 18s ease-in-out infinite 2s',
        'float-particle-3': 'float-particle-3 20s ease-in-out infinite 4s',
        'float-particle-4': 'float-particle-4 17s ease-in-out infinite 1s',
        'float-particle-5': 'float-particle-5 19s ease-in-out infinite 3s',
        'float-particle-6': 'float-particle-6 16s ease-in-out infinite 5s',
        // RoyalBackground animations
        'breathing': 'breathing 10s ease-in-out infinite',
        'breathing-slow': 'breathing-slow 14s ease-in-out infinite',
        'breathing-slower': 'breathing-slower 16s ease-in-out infinite',
        'breathing-delay': 'breathing-delay 12s ease-in-out infinite 2s',
        'shimmer': 'shimmer 5s ease-in-out infinite',
        'shimmer-delay': 'shimmer-delay 6s ease-in-out infinite 1.5s',
        'shimmer-slow': 'shimmer-slow 7s ease-in-out infinite 3s',
        'shimmer-slower': 'shimmer-slower 8s ease-in-out infinite 4s',
        'float': 'float 8s ease-in-out infinite',
        'float-slow': 'float-slow 12s ease-in-out infinite',
        'float-slower': 'float-slower 15s ease-in-out infinite',
        'float-delay': 'float-delay 10s ease-in-out infinite 2s',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.1) translate(-2%, 2%)' },
        },
        'subtle-float': {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        'reveal-text': {
          '0%': {
            transform: 'translateY(100%)',
          },
          '100%': {
            transform: 'translateY(0)',
          },
        },
        // ModernBackground keyframes
        'mesh-1': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)', opacity: '0.3' },
          '33%': { transform: 'translate(5%, -5%) rotate(120deg)', opacity: '0.4' },
          '66%': { transform: 'translate(-5%, 5%) rotate(240deg)', opacity: '0.35' },
        },
        'mesh-2': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)', opacity: '0.3' },
          '33%': { transform: 'translate(-5%, 5%) rotate(-120deg)', opacity: '0.35' },
          '66%': { transform: 'translate(5%, -5%) rotate(-240deg)', opacity: '0.4' },
        },
        'float-particle-1': {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0.4' },
          '50%': { transform: 'translate(100px, -80px)', opacity: '0.8' },
        },
        'float-particle-2': {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0.3' },
          '50%': { transform: 'translate(-80px, 100px)', opacity: '0.7' },
        },
        'float-particle-3': {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0.4' },
          '50%': { transform: 'translate(120px, 90px)', opacity: '0.8' },
        },
        'float-particle-4': {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0.3' },
          '50%': { transform: 'translate(-90px, -100px)', opacity: '0.7' },
        },
        'float-particle-5': {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0.4' },
          '50%': { transform: 'translate(110px, -70px)', opacity: '0.8' },
        },
        'float-particle-6': {
          '0%, 100%': { transform: 'translate(0, 0)', opacity: '0.3' },
          '50%': { transform: 'translate(-100px, 80px)', opacity: '0.7' },
        },
        // RoyalBackground keyframes
        'breathing': {
          '0%, 100%': { transform: 'scale(1) translate(0, 0)', opacity: '0.8' },
          '33%': { transform: 'scale(1.25) translate(20px, 15px)', opacity: '1' },
          '66%': { transform: 'scale(1.1) translate(-10px, 20px)', opacity: '0.9' },
        },
        'breathing-slow': {
          '0%, 100%': { transform: 'scale(1) translate(0, 0)', opacity: '0.7' },
          '40%': { transform: 'scale(1.3) translate(-25px, -20px)', opacity: '0.95' },
          '70%': { transform: 'scale(1.15) translate(15px, -10px)', opacity: '0.85' },
        },
        'breathing-slower': {
          '0%, 100%': { transform: 'scale(1) translate(0, 0)', opacity: '0.75' },
          '45%': { transform: 'scale(1.28) translate(18px, -22px)', opacity: '0.98' },
          '75%': { transform: 'scale(1.12) translate(-12px, 15px)', opacity: '0.88' },
        },
        'breathing-delay': {
          '0%, 100%': { transform: 'scale(1) translate(0, 0)', opacity: '0.65' },
          '50%': { transform: 'scale(1.22) translate(-18px, 18px)', opacity: '0.92' },
        },
        'shimmer': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        'shimmer-delay': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.75' },
        },
        'shimmer-slow': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.85' },
        },
        'shimmer-slower': {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.7' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%': { transform: 'translateY(-20px) translateX(10px)' },
          '66%': { transform: 'translateY(10px) translateX(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-30px) translateX(15px)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(25px) translateX(-15px)' },
        },
        'float-delay': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-25px) translateX(-20px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
