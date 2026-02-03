import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModernBackground from '../../components/ModernBackground';
import ScrollNavigation from '../../components/ScrollNavigation';
import CookieConsent from '../../components/CookieConsent';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

/**
 * PublicLayout - Layout wrapper for public-facing pages
 * Includes: Header, Footer, Background, Navigation
 */
const PublicLayout: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden font-sans relative">
      <ScrollToTop />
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
    </div>
  );
};

export default PublicLayout;
