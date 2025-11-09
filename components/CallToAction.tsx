import React from 'react';
import { ArrowRightIcon } from './icons';
import { useBookingModal } from '../contexts/BookingModalContext';

const CallToAction: React.FC = () => {
  const { openModal } = useBookingModal();

  return (
    <section className="relative py-20 sm:py-24 lg:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-red/90 backdrop-blur-sm rounded-3xl p-10 sm:p-16 lg:p-20 text-center shadow-2xl shadow-red-500/30 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-extrabold text-white tracking-tight">
            Your Car Deserves <br /> The Best
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/90">
            Give your car the elite treatment it needs. From deep cleaning and paint correction to long-lasting ceramic coatings, we deliver showroom results that last.
          </p>
          <div className="mt-10">
            <button
              onClick={() => openModal()}
              className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-brand-red bg-white rounded-full transition-all duration-300 hover:bg-gray-200 hover:scale-105"
            >
              Book An Appointment
              <ArrowRightIcon className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
