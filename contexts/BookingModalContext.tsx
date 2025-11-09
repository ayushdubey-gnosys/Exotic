import React, { createContext, useContext, useState, ReactNode } from 'react';

interface BookingModalContextType {
  isOpen: boolean;
  preselectedService: string;
  openModal: (service?: string) => void;
  closeModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextType | undefined>(undefined);

export const useBookingModal = () => {
  const context = useContext(BookingModalContext);
  if (!context) {
    throw new Error('useBookingModal must be used within BookingModalProvider');
  }
  return context;
};

interface BookingModalProviderProps {
  children: ReactNode;
}

export const BookingModalProvider: React.FC<BookingModalProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  const openModal = (service = '') => {
    setPreselectedService(service);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    // Reset preselected service after a delay to allow modal animation to finish
    setTimeout(() => setPreselectedService(''), 300);
  };

  return (
    <BookingModalContext.Provider value={{ isOpen, preselectedService, openModal, closeModal }}>
      {children}
    </BookingModalContext.Provider>
  );
};
