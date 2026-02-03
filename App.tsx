import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './src/contexts/AuthContext';

// Mixpanel Analytics
import './lib/mixpanel';

// Components
import LogoLoader from './components/LogoLoader';

// Layouts
import PublicLayout from './src/layouts/PublicLayout';

// Route Guards
import ProtectedRoute from './src/components/ProtectedRoute';
import PublicOnlyRoute from './src/components/PublicOnlyRoute';

// Public Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import CeramicCoatingPage from './pages/services/CeramicCoatingPage';
import PPFPage from './pages/services/PPFPage';
import PremiumDetailingPage from './pages/services/PremiumDetailingPage';
import GrapheneCoatingPage from './pages/services/GrapheneCoatingPage';
import InteriorProtectionPage from './pages/services/InteriorProtectionPage';
import MaintenanceWashPage from './pages/services/MaintenanceWashPage';
import SatinCoatingPage from './pages/services/SatinCoatingPage';
import GlassCoatingPage from './pages/services/GlassCoatingPage';
import CarWashPage from './pages/services/CarWashPage';
import InteriorCleaningPage from './pages/services/InteriorCleaningPage';
import CarCustomisationPage from './pages/services/CarCustomisationPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';

// Warranty & Admin Pages
import WarrantyPage from './src/pages/WarrantyPage';
import AdminLogin from './src/pages/admin/AdminLogin';
import AdminDashboard from './src/pages/admin/AdminDashboard';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load time (adjust as needed)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LogoLoader />;
  }

  return (
    <Router>
      <AuthProvider>
          <Routes>
            {/* Public Routes - Uses PublicLayout (Header + Footer) */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/services" element={<ServicesPage />} />

              {/* Service Detail Routes */}
              <Route path="/services/ceramic-coating" element={<CeramicCoatingPage />} />
              <Route path="/services/graphene-coating" element={<GrapheneCoatingPage />} />
              <Route path="/services/satin-coating" element={<SatinCoatingPage />} />
              <Route path="/services/glass-coating" element={<GlassCoatingPage />} />
              <Route path="/services/car-wash" element={<CarWashPage />} />
              <Route path="/services/interior-cleaning" element={<InteriorCleaningPage />} />
              <Route path="/services/ppf" element={<PPFPage />} />
              <Route path="/services/car-customisation" element={<CarCustomisationPage />} />
              <Route path="/services/premium-detailing" element={<PremiumDetailingPage />} />
              <Route path="/services/interior-protection" element={<InteriorProtectionPage />} />
              <Route path="/services/maintenance-wash" element={<MaintenanceWashPage />} />

              {/* General Routes */}
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/warranty" element={<WarrantyPage />} />
            </Route>

            {/* Admin Routes - Protected with authentication guards */}
            <Route
              path="/admin/login"
              element={
                <PublicOnlyRoute>
                  <AdminLogin />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/warranties/pending"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/warranties/approved"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/warranties/rejected"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;