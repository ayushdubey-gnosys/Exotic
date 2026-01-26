import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  XCircle,
  CheckCircle,
  AlertCircle,
  Calendar,
  ShieldCheck,
  User,
  Car,
  Hash,
  Clock,
  MapPin,
  Shield,
  Phone
} from 'lucide-react';

interface WarrantyResult {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vin_number: string;
  warranty_type: string;
  warranty_years: number;
  installation_date: string;
  branch?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string;
}

interface WarrantyCard3DProps {
  result: WarrantyResult | null;
  notFound: boolean;
  vin: string;
}

const WarrantyCard3D: React.FC<WarrantyCard3DProps> = ({ result, notFound, vin }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -8; // Reduced rotation for elegance
    const rotateYValue = ((x - centerX) / centerX) * 8;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
    setGlareX((x / rect.width) * 100);
    setGlareY((y / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareX(50);
    setGlareY(50);
  };

  if (notFound) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto mt-8 p-6 bg-gradient-to-br from-red-900/20 to-black border border-red-500/30 rounded-2xl backdrop-blur-xl flex flex-col items-center text-center"
      >
        <div className="p-4 bg-red-500/10 rounded-full mb-4">
          <XCircle className="w-10 h-10 text-red-500" />
        </div>
        <h3 className="text-xl font-cinzel font-bold text-white mb-2">No Warranty Found</h3>
        <p className="text-gray-400 text-sm mb-4">
          We couldn't find a warranty record for VIN/Car Number: <span className="text-white font-mono">{vin}</span>
        </p>
        <div className="px-4 py-2 bg-red-500/10 rounded-lg border border-red-500/20">
          <p className="text-xs text-red-400">Please verify the VIN/Car Number and phone number.</p>
        </div>
      </motion.div>
    );
  }

  if (!result) return null;

  // --- Logic ---
  const installDate = new Date(result.installation_date);
  const expiryDate = new Date(installDate);
  expiryDate.setFullYear(expiryDate.getFullYear() + result.warranty_years);
  
  const now = new Date();
  const isExpired = now > expiryDate;

  // --- Status Configuration with inline SVG icons for reliable rendering ---
  const CheckIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
    </svg>
  );

  const XIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M15 9l-6 6M9 9l6 6"/>
    </svg>
  );

  const AlertIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 8v4M12 16h.01"/>
    </svg>
  );

  let statusConfig = {
    text: 'PENDING APPROVAL',
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    icon: <ClockIcon />,
    glow: 'shadow-yellow-500/20'
  };

  if (result.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: 'text-red-500',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      icon: <XIcon />,
      glow: 'shadow-red-500/20'
    };
  } else if (result.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: 'text-red-400',
        bg: 'bg-red-500/10',
        border: 'border-red-500/20',
        icon: <AlertIcon />,
        glow: 'shadow-red-500/10'
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20',
        icon: <CheckIcon />,
        glow: 'shadow-emerald-500/20'
      };
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const DetailItem = ({ label, value, icon: Icon, fontClass = "font-sans" }: any) => (
    <div className="flex flex-col space-y-1">
      <div className="flex items-center gap-2 text-brand-silver/60">
        <Icon className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="text-[10px] uppercase tracking-widest font-semibold">{label}</span>
      </div>
      <p className={`text-white text-sm sm:text-lg ${fontClass} break-words`}>{value}</p>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-2xl mx-auto mt-12 perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="relative bg-[#0a0f1a] rounded-[24px] overflow-hidden shadow-2xl"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* --- Card Border (Premium Bronze) --- */}
        <div className="absolute inset-0 rounded-[24px] border border-brand-bronze/30 z-20 pointer-events-none" />
        
        {/* --- Dynamic Glare --- */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 z-30 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
          }}
        />

        {/* --- Background Texture --- */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900" />
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(155,118,83,0.03)_50%,transparent_75%,transparent_100%)] bg-[size:20px_20px]" />
          {/* Top Right Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-[80px]" />
          {/* Bottom Left Glow */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-bronze/10 rounded-full blur-[80px]" />
        </div>

        {/* --- Card Content --- */}
        <div className="relative z-10 flex flex-col h-full">
          
          {/* 1. Header */}
          <div className="flex justify-between items-start p-4 sm:p-6 border-b border-white/5">
            <div>
              <h2 className="text-lg sm:text-xl font-cinzel font-bold text-white tracking-wide">
                Exotic Car Detailing Studio
              </h2>
              <p className="text-brand-gold/80 text-[10px] sm:text-xs italic mt-0.5">We Detail With Passion</p>
              <p className="text-brand-gold text-[10px] sm:text-xs tracking-[0.2em] uppercase mt-1">Warranty Card</p>
            </div>
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 rounded-full p-2 backdrop-blur-sm border border-brand-bronze/30 flex items-center justify-center flex-shrink-0">
               <img
                src="/logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          </div>

          {/* 2. Main Grid Details */}
          <div className="p-4 sm:p-6 grid grid-cols-2 gap-y-5 gap-x-4 sm:gap-x-6">
            <DetailItem
              label="Product Name"
              value={result.warranty_type}
              icon={ShieldCheck}
              fontClass="font-cinzel font-bold text-brand-gold text-sm sm:text-base"
            />
            <DetailItem
              label="Registered To"
              value={result.customer_name}
              icon={User}
              fontClass="font-semibold text-sm sm:text-base"
            />
            <DetailItem
              label="Vehicle"
              value={`${result.vehicle_make} ${result.vehicle_model}`}
              icon={Car}
              fontClass="font-semibold text-sm sm:text-base"
            />
            <DetailItem
              label="VIN/Car Number"
              value={result.vin_number}
              icon={Hash}
              fontClass="font-mono tracking-wider text-sm"
            />
            <DetailItem
              label="Installed Date"
              value={formatDate(installDate)}
              icon={Calendar}
              fontClass="font-mono text-sm"
            />
            <DetailItem
              label="Expires On"
              value={formatDate(expiryDate)}
              icon={Calendar}
              fontClass="font-mono text-sm"
            />
            <DetailItem
              label="Branch"
              value={result.branch || 'N/A'}
              icon={MapPin}
              fontClass="text-sm"
            />
            <DetailItem
              label="Warranty Period"
              value={`${result.warranty_years} Year${result.warranty_years > 1 ? 's' : ''}`}
              icon={Shield}
              fontClass="font-semibold text-sm"
            />
          </div>

          {/* 3. Coverage Info */}
          <div className="mx-4 sm:mx-6 mb-4 p-3 sm:p-4 bg-brand-gold/5 border border-brand-bronze/20 rounded-xl">
            <p className="text-[10px] sm:text-xs text-brand-gold/80 font-semibold uppercase tracking-wider mb-2">Coverage Includes</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-[10px] sm:text-xs text-gray-400">Yellowing Protection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-[10px] sm:text-xs text-gray-400">Cracking & Peeling</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-[10px] sm:text-xs text-gray-400">Staining Protection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-[10px] sm:text-xs text-gray-400">Manufacturing Defects</span>
              </div>
            </div>
          </div>

          {/* 4. Contact Info */}
          <div className="mx-4 sm:mx-6 mb-4 flex items-center justify-between text-gray-500">
            <div className="flex items-center gap-2">
              <Phone className="w-3 h-3" />
              <span className="text-[10px] sm:text-xs">+91 74350 10050</span>
            </div>
            <div className="text-[9px] sm:text-[10px] font-mono text-gray-600">
              ID: {result.id.substring(0, 8).toUpperCase()}
            </div>
          </div>

          {/* 5. Footer Status Bar */}
          <div className={`px-4 sm:px-6 py-3 sm:py-4 ${statusConfig.bg} border-t ${statusConfig.border} flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusConfig.color === 'text-emerald-400' ? 'bg-emerald-400' : statusConfig.color === 'text-yellow-500' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${statusConfig.color === 'text-emerald-400' ? 'bg-emerald-400' : statusConfig.color === 'text-yellow-500' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
              </span>
              <span className={`text-xs sm:text-sm font-bold tracking-wider ${statusConfig.color}`}>
                {statusConfig.text}
              </span>
            </div>

            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border bg-black/30 ${statusConfig.border} ${statusConfig.color} flex-shrink-0 flex items-center justify-center text-lg font-bold`}>
              {result.status === 'APPROVED' && !isExpired && '✓'}
              {result.status === 'APPROVED' && isExpired && '!'}
              {result.status === 'REJECTED' && '✕'}
              {result.status === 'PENDING' && '⏳'}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

export default WarrantyCard3D;