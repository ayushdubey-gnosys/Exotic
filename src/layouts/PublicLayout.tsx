import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModernBackground from '../../components/ModernBackground';
import ScrollNavigation from '../../components/ScrollNavigation';
import CookieConsent from '../../components/CookieConsent';
import BookingModalManager from '../../components/BookingModalManager';

/**
 * PublicLayout - Layout wrapper for public-facing pages
 * Includes: Header, Footer, Background, Navigation, Modals
 */
const PublicLayout: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden font-sans relative">
      <ModernBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollNavigation />
      <CookieConsent />
      <BookingModalManager />
    </div>
  );
};

export default PublicLayout;
