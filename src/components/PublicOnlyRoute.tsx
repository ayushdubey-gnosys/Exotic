import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface PublicOnlyRouteProps {
  children: React.ReactNode;
}

/**
 * PublicOnlyRoute - Route guard for public-only pages (like login)
 * Redirects authenticated users to dashboard
 */
const PublicOnlyRoute: React.FC<PublicOnlyRouteProps> = ({ children }) => {
  const { session, isAdmin, loading } = useAuth();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0f1a] via-[#0f1419] to-[#0a0f1a] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#5dc3c7]">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xl font-medium">Loading...</span>
        </div>
      </div>
    );
  }

  // Redirect to dashboard if already authenticated as admin
  if (session && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  // Redirect to home if authenticated but not admin
  if (session && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default PublicOnlyRoute;
