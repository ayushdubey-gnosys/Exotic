import React, { useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={handleBackdropClick}
        >
          {/* Decorative background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
          </div>

          <motion.div
            ref={modalRef}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-2xl shadow-2xl shadow-brand-gold/10 border border-brand-gold/20"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header with gradient background */}
            <div className="sticky top-0 z-10 bg-gradient-to-r from-zinc-900/95 via-black/95 to-zinc-900/95 backdrop-blur-xl border-b border-brand-gold/30">
              <div className="flex items-center justify-between p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 rounded-lg">
                    <Sparkles className="w-5 h-5 text-brand-gold" />
                  </div>
                  <h2 id="modal-title" className="text-2xl sm:text-3xl font-cinzel font-bold bg-gradient-to-r from-brand-gold via-brand-bronze to-brand-gold bg-clip-text text-transparent">
                    {title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="group p-2.5 text-gray-400 hover:text-white transition-all duration-300 rounded-xl hover:bg-brand-gold/10 border border-transparent hover:border-brand-gold/30"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              {/* Decorative line */}
              <div className="h-px bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
            </div>

            {/* Content with hidden scrollbar */}
            <div className="overflow-y-auto max-h-[calc(90vh-120px)] p-6 sm:p-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {children}
            </div>

            {/* Bottom gradient glow */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-gold/5 to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
