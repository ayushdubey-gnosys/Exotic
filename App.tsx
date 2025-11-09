import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingModalProvider } from './contexts/BookingModalContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ModernBackground from './components/ModernBackground';
import ScrollNavigation from './components/ScrollNavigation';
import CookieConsent from './components/CookieConsent';
import BookingModalManager from './components/BookingModalManager';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import FranchisePage from './pages/FranchisePage';
import CeramicCoatingPage from './pages/services/CeramicCoatingPage';
import PPFPage from './pages/services/PPFPage';
import PremiumDetailingPage from './pages/services/PremiumDetailingPage';
import GrapheneCoatingPage from './pages/services/GrapheneCoatingPage';
import InteriorProtectionPage from './pages/services/InteriorProtectionPage';
import MaintenanceWashPage from './pages/services/MaintenanceWashPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';

const App: React.FC = () => {
  return (
    <Router>
      <BookingModalProvider>
        <div className="bg-black text-white overflow-x-hidden font-sans relative">
          <ModernBackground />
          <div className="relative z-10">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/ceramic-coating" element={<CeramicCoatingPage />} />
                <Route path="/services/ppf" element={<PPFPage />} />
                <Route path="/services/premium-detailing" element={<PremiumDetailingPage />} />
                <Route path="/services/graphene-coating" element={<GrapheneCoatingPage />} />
                <Route path="/services/interior-protection" element={<InteriorProtectionPage />} />
                <Route path="/services/maintenance-wash" element={<MaintenanceWashPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/franchise" element={<FranchisePage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <ScrollNavigation />
          <CookieConsent />
          <BookingModalManager />
        </div>
      </BookingModalProvider>
    </Router>
  );
};

export default App;
