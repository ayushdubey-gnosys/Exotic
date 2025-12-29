import React from 'react';
import { X, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText: string;
  cancelText?: string;
  type: 'approve' | 'reject' | 'danger';
  isLoading?: boolean;
}

/**
 * ConfirmationModal - Professional confirmation dialog for admin actions
 * Supports approve, reject, and danger action types with appropriate styling
 */
const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText = 'Cancel',
  type,
  isLoading = false,
}) => {
  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'approve':
        return {
          icon: CheckCircle,
          iconColor: 'text-green-500',
          iconBg: 'bg-green-500/10',
          buttonBg: 'bg-green-500 hover:bg-green-600',
          borderColor: 'border-green-500/30',
        };
      case 'reject':
        return {
          icon: XCircle,
          iconColor: 'text-red-500',
          iconBg: 'bg-red-500/10',
          buttonBg: 'bg-red-500 hover:bg-red-600',
          borderColor: 'border-red-500/30',
        };
      case 'danger':
        return {
          icon: AlertCircle,
          iconColor: 'text-orange-500',
          iconBg: 'bg-orange-500/10',
          buttonBg: 'bg-orange-500 hover:bg-orange-600',
          borderColor: 'border-orange-500/30',
        };
    }
  };

  const styles = getTypeStyles();
  const Icon = styles.icon;

  const handleConfirm = () => {
    onConfirm();
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity duration-200 ease-out"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.2s ease-out forwards' }}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-gradient-to-br from-[#0a0f1a] to-[#0f1419] border border-[#5dc3c7]/30 rounded-2xl shadow-2xl shadow-[#5dc3c7]/10 max-w-md w-full pointer-events-auto transition-all duration-200 ease-out"
          onClick={(e) => e.stopPropagation()}
          style={{ animation: 'slideUp 0.2s ease-out forwards' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${styles.iconBg} border ${styles.borderColor}`}>
                <Icon className={`w-6 h-6 ${styles.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-white">{title}</h3>
            </div>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-gray-300 text-base leading-relaxed">{message}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 p-6 border-t border-gray-800">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {cancelText}
            </button>
            <button
              onClick={handleConfirm}
              disabled={isLoading}
              className={`flex-1 px-4 py-3 rounded-xl text-white transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${styles.buttonBg}`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                confirmText
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmationModal;
