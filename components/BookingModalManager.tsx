import React from 'react';
import Modal from './Modal';
import BookingForm from './BookingForm';
import { useBookingModal } from '../contexts/BookingModalContext';

const BookingModalManager: React.FC = () => {
  const { isOpen, preselectedService, closeModal } = useBookingModal();

  return (
    <Modal isOpen={isOpen} onClose={closeModal} title="Book Your Service">
      <BookingForm preselectedService={preselectedService} onSuccess={closeModal} />
    </Modal>
  );
};

export default BookingModalManager;
