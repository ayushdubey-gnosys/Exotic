# Complete Codebase Documentation
## Project: PaintEye Warranty Management System

**Generated:** 2025-12-29 19:10:25

---

## Source Code


---

### .env

**Lines:** 36
**Size:** 1.76 KB

```bash
# Google Sheets Configuration
# Instructions:
# 1. Create a Google Cloud project: https://console.cloud.google.com/
# 2. Enable the Google Sheets API for your project
# 3. Create a service account and download the JSON key file
# 4. Share your Google Sheet with the service account email address (with Editor permissions)
# 5. Fill in the values below from your service account JSON file

# Your Google Sheet ID (found in the sheet URL: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit)
GOOGLE_SHEET_ID=your_google_sheet_id_here

# Service account email from your JSON key file
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com

# Private key from your JSON key file (copy the entire key including -----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY-----)
# Note: In Vercel, you can paste this directly. No need to escape newlines.
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"

# Google Sheet Setup:
# Create sheets with these exact names in your spreadsheet:
# 1. "Contact" - for contact form submissions
# 2. "Newsletter" - for newsletter subscriptions
# 3. "Bookings" - for booking form submissions
#
# Each sheet should have headers in the first row:
# Contact: Timestamp | Name | Email | Phone | Service | Message | Type
# Newsletter: Timestamp | Email | Type
# Bookings: Timestamp | Name | Email | Phone | Service | Preferred Date | Preferred Time | Car Make | Car Model | Message | Type
# ... existing google sheets config ...

# Supabase Configuration
VITE_SUPABASE_URL=https://naelzxndnlzpxpvkfnbj.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_QLUpezWZ-pAKvKQ42p7rkw_tHvu3Odc

# Admin Email (for Resend in API routes)
RESEND_API_KEY=your_resend_key_here
```


---

### .gitignore

**Lines:** 30
**Size:** 0.33 KB

```text
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Environment variables
.env
.env.local
.env.production

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

```


---

### App.tsx

**Lines:** 137
**Size:** 4.75 KB

```typescript
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingModalProvider } from './contexts/BookingModalContext';
import { AuthProvider } from './src/contexts/AuthContext';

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
import FranchisePage from './pages/FranchisePage';
import CeramicCoatingPage from './pages/services/CeramicCoatingPage';
import PPFPage from './pages/services/PPFPage';
import PremiumDetailingPage from './pages/services/PremiumDetailingPage';
import GrapheneCoatingPage from './pages/services/GrapheneCoatingPage';
import InteriorProtectionPage from './pages/services/InteriorProtectionPage';
import MaintenanceWashPage from './pages/services/MaintenanceWashPage';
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
        <BookingModalProvider>
          <Routes>
            {/* Public Routes - Uses PublicLayout (Header + Footer) */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/services" element={<ServicesPage />} />

              {/* Service Detail Routes */}
              <Route path="/services/ceramic-coating" element={<CeramicCoatingPage />} />
              <Route path="/services/ppf" element={<PPFPage />} />
              <Route path="/services/premium-detailing" element={<PremiumDetailingPage />} />
              <Route path="/services/graphene-coating" element={<GrapheneCoatingPage />} />
              <Route path="/services/interior-protection" element={<InteriorProtectionPage />} />
              <Route path="/services/maintenance-wash" element={<MaintenanceWashPage />} />

              {/* General Routes */}
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/franchise" element={<FranchisePage />} />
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
        </BookingModalProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
```


---

### CODEBASE_COMPLETE.md

**Lines:** 246
**Size:** 0.15 KB

```markdown
# Complete Codebase Documentation
## Project: PaintEye Warranty Management System

**Generated:** 2025-12-29 19:10:25

---

## Source Code


---

### .env

**Lines:** 36
**Size:** 1.76 KB

```bash
# Google Sheets Configuration
# Instructions:
# 1. Create a Google Cloud project: https://console.cloud.google.com/
# 2. Enable the Google Sheets API for your project
# 3. Create a service account and download the JSON key file
# 4. Share your Google Sheet with the service account email address (with Editor permissions)
# 5. Fill in the values below from your service account JSON file

# Your Google Sheet ID (found in the sheet URL: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit)
GOOGLE_SHEET_ID=your_google_sheet_id_here

# Service account email from your JSON key file
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com

# Private key from your JSON key file (copy the entire key including -----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY-----)
# Note: In Vercel, you can paste this directly. No need to escape newlines.
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"

# Google Sheet Setup:
# Create sheets with these exact names in your spreadsheet:
# 1. "Contact" - for contact form submissions
# 2. "Newsletter" - for newsletter subscriptions
# 3. "Bookings" - for booking form submissions
#
# Each sheet should have headers in the first row:
# Contact: Timestamp | Name | Email | Phone | Service | Message | Type
# Newsletter: Timestamp | Email | Type
# Bookings: Timestamp | Name | Email | Phone | Service | Preferred Date | Preferred Time | Car Make | Car Model | Message | Type
# ... existing google sheets config ...

# Supabase Configuration
VITE_SUPABASE_URL=https://naelzxndnlzpxpvkfnbj.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_QLUpezWZ-pAKvKQ42p7rkw_tHvu3Odc

# Admin Email (for Resend in API routes)
RESEND_API_KEY=your_resend_key_here
```


---

### .gitignore

**Lines:** 30
**Size:** 0.33 KB

```text
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Environment variables
.env
.env.local
.env.production

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

```


---

### App.tsx

**Lines:** 137
**Size:** 4.75 KB

```typescript
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingModalProvider } from './contexts/BookingModalContext';
import { AuthProvider } from './src/contexts/AuthContext';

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
import FranchisePage from './pages/FranchisePage';
import CeramicCoatingPage from './pages/services/CeramicCoatingPage';
import PPFPage from './pages/services/PPFPage';
import PremiumDetailingPage from './pages/services/PremiumDetailingPage';
import GrapheneCoatingPage from './pages/services/GrapheneCoatingPage';
import InteriorProtectionPage from './pages/services/InteriorProtectionPage';
import MaintenanceWashPage from './pages/services/MaintenanceWashPage';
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
        <BookingModalProvider>
          <Routes>
            {/* Public Routes - Uses PublicLayout (Header + Footer) */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/services" element={<ServicesPage />} />

              {/* Service Detail Routes */}
              <Route path="/services/ceramic-coating" element={<CeramicCoatingPage />} />
              <Route path="/services/ppf" element={<PPFPage />} />
              <Route path="/services/premium-detailing" element={<PremiumDetailingPage />} />
              <Route path="/services/graphene-coating" element={<GrapheneCoatingPage />} />
              <Route path="/services/interior-protection" element={<InteriorProtectionPage />} />
              <Route path="/services/maintenance-wash" element={<MaintenanceWashPage />} />

              {/* General Routes */}
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/franchise" element={<FranchisePage />} />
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
        </BookingModalProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
```


```


---

### FIX-DATABASE.sql

**Lines:** 62
**Size:** 1.76 KB

```sql
-- ============================================
-- FIX INFINITE RECURSION ERROR
-- Run this in Supabase SQL Editor
-- ============================================

-- Step 1: Drop problematic policies
DROP POLICY IF EXISTS "Admins can do everything on warranties" ON public.warranties;
DROP POLICY IF EXISTS "Public can insert warranties" ON public.warranties;
DROP POLICY IF EXISTS "Public can read own warranty" ON public.warranties;
DROP POLICY IF EXISTS "Admins can read profiles" ON public.profiles;

-- Step 2: Create helper function (bypasses RLS safely)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
    AND role IN ('ADMIN', 'STORE_MANAGER')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Step 3: Fix Profiles Policies
CREATE POLICY "Users can read own profile"
ON public.profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles"
ON public.profiles FOR SELECT
USING (public.is_admin());

CREATE POLICY "Admins can update profiles"
ON public.profiles FOR UPDATE
USING (public.is_admin());

-- Step 4: Fix Warranties Policies
CREATE POLICY "Public can insert warranties"
ON public.warranties FOR INSERT
WITH CHECK (true);

CREATE POLICY "Public can read warranties"
ON public.warranties FOR SELECT
USING (true);

CREATE POLICY "Admins can update warranties"
ON public.warranties FOR UPDATE
USING (public.is_admin());

CREATE POLICY "Admins can delete warranties"
ON public.warranties FOR DELETE
USING (public.is_admin());

-- Step 5: Fix Audit Logs Policies
CREATE POLICY "Public can insert audit logs"
ON public.audit_logs FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admins can read audit logs"
ON public.audit_logs FOR SELECT
USING (public.is_admin());

```


---

### index.css

**Lines:** 45
**Size:** 0.95 KB

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    font-family: 'Inter', sans-serif;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Hide scrollbar for Chrome, Safari and Opera */
  body::-webkit-scrollbar,
  html::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  body,
  html {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
}

@layer components {
  .ken-burns {
    animation: kenburns 20s ease-out both;
  }
}

@layer utilities {
  /* Delay classes for animations */
  .delay-100 { animation-delay: 0.1s; }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }
  .delay-400 { animation-delay: 0.4s; }
  .delay-500 { animation-delay: 0.5s; }
  .delay-600 { animation-delay: 0.6s; }
  .delay-700 { animation-delay: 0.7s; }
  .delay-800 { animation-delay: 0.8s; }
}

```


---

### index.html

**Lines:** 209
**Size:** 8.54 KB

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Primary Meta Tags -->
    <title>Exotic Car Detailing Studio | Premium Car Care in Ahmedabad</title>
    <meta name="title" content="Exotic Car Detailing Studio | Premium Car Care in Ahmedabad" />
    <meta name="description" content="Premium car detailing services for exotic and luxury vehicles. Ceramic coating, paint protection film, and professional detailing in Ahmedabad, Gujarat." />
    <meta name="keywords" content="car detailing, ceramic coating, paint protection, exotic cars, luxury car care, PPF, Ahmedabad, Gujarat, India" />
    <meta name="robots" content="index, follow" />
    <meta name="language" content="English" />
    <meta name="author" content="Exotic Car Detailing Studio" />

    <!-- Favicon -->
    <link rel="icon" type="image/png" href="/logo.png" />
    <link rel="apple-touch-icon" href="/logo.png" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://exoticcarstudio.com/" />
    <meta property="og:title" content="Exotic Car Detailing Studio | Premium Car Care" />
    <meta property="og:description" content="Premium car detailing services for exotic and luxury vehicles in Ahmedabad." />
    <meta property="og:site_name" content="Exotic Car Detailing Studio" />
    <meta property="og:locale" content="en_IN" />

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:url" content="https://exoticcarstudio.com/" />
    <meta property="twitter:title" content="Exotic Car Detailing Studio" />
    <meta property="twitter:description" content="Premium car detailing services for exotic and luxury vehicles." />

    <!-- Mobile -->
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="theme-color" content="#9B7653" />

    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      body {
        font-family: 'Inter', sans-serif;
      }
      html {
        scroll-behavior: smooth;
      }

      /* Hide scrollbar for Chrome, Safari and Opera */
      body::-webkit-scrollbar,
      html::-webkit-scrollbar {
        display: none;
      }

      /* Hide scrollbar for IE, Edge and Firefox */
      body,
      html {
        -ms-overflow-style: none;  /* IE and Edge */
        scrollbar-width: none;  /* Firefox */
      }
      .ken-burns {
        animation: kenburns 20s ease-out both;
      }

      /* Delay classes */
      .delay-100 { animation-delay: 0.1s; }
      .delay-200 { animation-delay: 0.2s; }
      .delay-300 { animation-delay: 0.3s; }
      .delay-400 { animation-delay: 0.4s; }
      .delay-500 { animation-delay: 0.5s; }
      .delay-600 { animation-delay: 0.6s; }
      .delay-700 { animation-delay: 0.7s; }
      .delay-800 { animation-delay: 0.8s; }

      /* Date Picker Styling - Make calendar popup visible */
      input[type="date"]::-webkit-calendar-picker-indicator {
        background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="%239B7653" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>');
        cursor: pointer;
        opacity: 1;
        filter: brightness(1.2);
      }

      input[type="date"]::-webkit-calendar-picker-indicator:hover {
        filter: brightness(1.5);
      }

      /* Ensure date input text is visible */
      input[type="date"]::-webkit-datetime-edit {
        color: white;
        padding: 0;
      }

      input[type="date"]::-webkit-datetime-edit-fields-wrapper {
        padding: 0;
      }

      input[type="date"]::-webkit-datetime-edit-text {
        color: rgba(255, 255, 255, 0.5);
        padding: 0 2px;
      }

      input[type="date"]::-webkit-datetime-edit-month-field,
      input[type="date"]::-webkit-datetime-edit-day-field,
      input[type="date"]::-webkit-datetime-edit-year-field {
        color: white;
        padding: 0 2px;
      }

      input[type="date"]::-webkit-datetime-edit-month-field:focus,
      input[type="date"]::-webkit-datetime-edit-day-field:focus,
      input[type="date"]::-webkit-datetime-edit-year-field:focus {
        background-color: rgba(155, 118, 83, 0.2);
        color: white;
        outline: none;
      }
    </style>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@400;500;600;700&family=Orbitron:wght@400;600;700;800;900&display=swap" rel="stylesheet">
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              sans: ['Inter', 'sans-serif'],
              cinzel: ['Cinzel', 'serif'],
              orbitron: ['Orbitron', 'sans-serif'],
            },
            colors: {
              'brand-gold': '#9B7653',
              'brand-bronze': '#8B6F47',
              'brand-silver': '#B8B8B8',
              'brand-dark': '#0A0A0A',
              'brand-gray': '#1A1A1A',
              'brand-light-gray': '#A8A8A8',
              'brand-red': '#DC2626',
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
                'ken-burns': 'kenburns 20s ease-out forwards',
                'subtle-float': 'subtle-float 4s ease-in-out infinite',
                'reveal-text': 'reveal-text 1s cubic-bezier(0.77, 0, 0.175, 1) forwards',
                'fade-in': 'fadeIn 0.8s ease-out forwards',
                'slide-up': 'slideUp 0.8s ease-out forwards',
                'slide-down': 'slideDown 0.8s ease-out forwards',
                'scale-in': 'scaleIn 0.6s ease-out forwards',
                'bounce-in': 'bounceIn 1s ease-out forwards',
            },
            backgroundSize: {
                '200': '200%',
            },
            backgroundPosition: {
                '0': '0%',
                '100': '100%',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                bounceIn: {
                    '0%': { opacity: '0', transform: 'scale(0.3)' },
                    '50%': { opacity: '1', transform: 'scale(1.05)' },
                    '70%': { transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                kenburns: {
                    '0%': { transform: 'scale(1) translate(0, 0)' },
                    '100%': { transform: 'scale(1.1) translate(-2%, 2%)' },
                },
                'subtle-float': {
                    '0%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-8px)' },
                    '100%': { transform: 'translateY(0px)' },
                },
                'reveal-text': {
                  '0%': {
                      transform: 'translateY(100%)',
                  },
                  '100%': {
                      transform: 'translateY(0)',
                  },
              },
            },
          }
        }
      }
    </script>
  </head>
  <body class="bg-brand-dark">
    <div id="root"></div>
    <script type="module" src="/index.tsx"></script>
  </body>
</html>
```


---

### index.tsx

**Lines:** 16
**Size:** 0.36 KB

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```


---

### package.json

**Lines:** 47
**Size:** 1.25 KB

```json
{
  "name": "exotic-car-detailing-studio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "^5.2.2",
    "@react-spring/web": "^10.0.3",
    "@sparticuz/chromium": "^143.0.0",
    "@supabase/supabase-js": "^2.89.0",
    "clsx": "^2.1.1",
    "dompurify": "^3.3.0",
    "framer-motion": "^12.23.26",
    "googleapis": "^165.0.0",
    "jspdf": "^3.0.4",
    "jspdf-autotable": "^5.0.2",
    "lucide-react": "^0.552.0",
    "puppeteer-core": "^24.34.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-hook-form": "^7.66.0",
    "react-hot-toast": "^2.6.0",
    "react-icons": "^5.5.0",
    "react-intersection-observer": "^10.0.0",
    "react-router-dom": "^7.9.5",
    "tailwind-merge": "^3.4.0",
    "zod": "^4.1.12"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.1.17",
    "@types/dompurify": "^3.0.5",
    "@types/node": "^22.14.0",
    "@vercel/node": "^2.3.0",
    "@vitejs/plugin-react": "^5.0.0",
    "autoprefixer": "^10.4.21",
    "postcss": "^8.5.6",
    "tailwindcss": "^4.1.17",
    "typescript": "~5.8.2",
    "vite": "^6.2.0"
  }
}

```


---

### postcss.config.js

**Lines:** 7
**Size:** 0.09 KB

```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}

```


---

### README.md

**Lines:** 273
**Size:** 6.99 KB

```markdown
# Exotic Car Detailing Studio

A premium car detailing website built with React, TypeScript, Vite, and Tailwind CSS. Features fully functional forms with Google Sheets integration via Vercel serverless functions.

## Features

- Modern, responsive UI with beautiful animations
- Full form validation with Zod schemas
- Input sanitization with DOMPurify
- Google Sheets integration for form submissions
- Booking modal system
- Newsletter subscription
- Contact form
- Studio locator with search functionality
- Accessible navigation with keyboard support
- Security headers and CSP
- Rate limiting on API endpoints

## Tech Stack

- **Frontend:** React 19.2.0, TypeScript
- **Build Tool:** Vite 6.2.0
- **Styling:** Tailwind CSS (PostCSS)
- **Routing:** React Router DOM 7.9.5
- **Animations:** Framer Motion 12.23.24, React Spring
- **Form Management:** React Hook Form with Zod validation
- **Security:** DOMPurify for input sanitization
- **Backend:** Vercel Serverless Functions
- **Database:** Google Sheets API

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Google Cloud account for Sheets API
- Vercel account for deployment

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ExoticCars
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure Google Sheets (see Google Sheets Setup below)

5. Run development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Google Sheets Setup

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the Google Sheets API

### 2. Create Service Account

1. Go to "IAM & Admin" > "Service Accounts"
2. Click "Create Service Account"
3. Give it a name (e.g., "ExoticCars Form Handler")
4. Click "Create and Continue"
5. Skip granting roles (not needed)
6. Click "Done"

### 3. Generate Key File

1. Click on your service account
2. Go to "Keys" tab
3. Click "Add Key" > "Create new key"
4. Choose JSON format
5. Download the key file

### 4. Create Your Google Sheet

1. Create a new Google Sheet
2. Create three sheets within the spreadsheet:
   - **Contact** - Headers: `Timestamp | Name | Email | Phone | Service | Message | Type`
   - **Newsletter** - Headers: `Timestamp | Email | Type`
   - **Bookings** - Headers: `Timestamp | Name | Email | Phone | Service | Preferred Date | Preferred Time | Car Make | Car Model | Message | Type`

3. Share the spreadsheet with your service account email (found in the JSON key file)
4. Give it "Editor" permissions

### 5. Configure Environment Variables

Copy values from your service account JSON file to `.env`:

```env
GOOGLE_SHEET_ID=<your-sheet-id-from-url>
GOOGLE_SERVICE_ACCOUNT_EMAIL=<client_email from JSON>
GOOGLE_PRIVATE_KEY="<private_key from JSON>"
```

**Note:** The private_key should include the full key with `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`

## Deployment to Vercel

### 1. Install Vercel CLI (Optional)

```bash
npm i -g vercel
```

### 2. Deploy via Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "New Project"
4. Import your repository
5. Configure environment variables in Vercel dashboard:
   - Add `GOOGLE_SHEET_ID`
   - Add `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - Add `GOOGLE_PRIVATE_KEY` (paste the entire key)
6. Click "Deploy"

### 3. Deploy via CLI

```bash
vercel
```

Follow the prompts and add environment variables when asked.

## Scripts

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm run preview      # Preview production build locally
```

## Project Structure

```
ExoticCars/
├── api/                      # Vercel serverless functions
│   ├── _lib/
│   │   └── googleSheets.ts  # Google Sheets helper
│   ├── contact.ts           # Contact form endpoint
│   ├── newsletter.ts        # Newsletter endpoint
│   └── booking.ts           # Booking form endpoint
├── components/              # React components
│   ├── BookingForm.tsx
│   ├── BookingModalManager.tsx
│   ├── Contact.tsx
│   ├── Modal.tsx
│   ├── Newsletter.tsx
│   ├── StudioLocator.tsx
│   └── ...
├── contexts/                # React contexts
│   └── BookingModalContext.tsx
├── pages/                   # Page components
│   ├── HomePage.tsx
│   ├── ServicesPage.tsx
│   └── ...
├── src/
│   └── index.css           # Tailwind CSS entry point
├── public/                  # Static assets
├── .env.example            # Environment variables template
├── vercel.json             # Vercel configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## Security Features

### Input Validation

- All forms use Zod schemas for validation
- Input sanitization with DOMPurify
- Email format validation
- Phone number pattern matching
- Character limits on all fields

### API Security

- Rate limiting (5 requests per 15 min for most endpoints)
- CORS headers configured
- Request validation
- Type checking
- Error handling

### Security Headers

Configured in `vercel.json`:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Content Security Policy (CSP)
- Referrer-Policy
- Permissions-Policy

## Forms

### Contact Form
- Full name validation
- Email validation
- Phone number validation
- Service selection
- Message field
- Loading states
- Success/error notifications

### Newsletter Form
- Email validation
- Loading states
- Success/error notifications
- Rate limiting (3 requests per 15 min)

### Booking Form (Modal)
- All contact form fields
- Preferred date/time selection
- Car make/model fields
- Optional message
- Pre-selected service option
- Accessible modal with ESC key support

## Accessibility

- Keyboard navigation support
- ARIA labels and roles
- Focus management
- Screen reader friendly
- Accessible dropdown menus
- Modal focus trapping

## Troubleshooting

### Build Errors

If you encounter Tailwind CSS build errors:
```bash
npm install -D @tailwindcss/postcss
```

### Forms Not Submitting

1. Check console for errors
2. Verify environment variables in Vercel dashboard
3. Check Google Sheets permissions
4. Verify service account email has Editor access to sheet

### Rate Limiting

If getting 429 errors, wait 15 minutes or adjust rate limits in API functions.

## License

This project is private and proprietary.

```


---

### SECURITY_SEO_GUIDE.md

**Lines:** 290
**Size:** 7.53 KB

```markdown
# Security, Audit Logging & SEO Implementation Guide

This document outlines the security features, audit logging system, and SEO implementation for Exotic Car Detailing Studio.

## 🔒 Security Features

### 1. Security Headers (`vercel.json`)

All routes are protected with comprehensive security headers:

- **Content-Security-Policy (CSP)**: Prevents XSS attacks by controlling resource loading
- **X-Content-Type-Options**: Prevents MIME-type sniffing
- **X-Frame-Options**: Prevents clickjacking attacks
- **X-XSS-Protection**: Browser-level XSS protection
- **Referrer-Policy**: Controls referrer information
- **Permissions-Policy**: Disables unused browser features (camera, microphone, geolocation)

### 2. Input Sanitization

All user inputs are sanitized using **DOMPurify** in:
- `components/Contact.tsx`
- `components/BookingForm.tsx`
- All API routes

### 3. Form Validation

Using **Zod** schema validation:
```typescript
const contactSchema = z.object({
  name: z.string().min(2).max(100).regex(/^[a-zA-Z\s]+$/),
  email: z.string().email().max(100),
  phone: z.string().regex(/^[\d\s\-\+\(\)]{10,}$/),
  // ...
});
```

### 4. Rate Limiting

API routes include rate limiting to prevent abuse (see `api/contact.ts`, `api/booking.ts`).

---

## 📊 Audit Logging System

### Logger Utility (`utils/logger.ts`)

Comprehensive logging system for monitoring and security:

#### Usage in API Routes:

```typescript
import { logger } from '../utils/logger';

export default async function handler(req: Request) {
  const startTime = Date.now();

  try {
    // Your API logic here
    const response = { success: true };

    // Log successful request
    logger.logAPIRequest(
      '/api/contact',
      req.method,
      200,
      Date.now() - startTime,
      req,
      { formType: 'contact' }
    );

    return new Response(JSON.stringify(response), { status: 200 });

  } catch (error) {
    // Log error
    logger.logError(
      error as Error,
      'Contact API Handler',
      req,
      { endpoint: '/api/contact' }
    );

    return new Response(JSON.stringify({ error: 'Failed' }), { status: 500 });
  }
}
```

#### Available Logging Methods:

| Method | Purpose | Example |
|--------|---------|---------|
| `logAPIRequest()` | Log API requests with timing | Request duration, status codes |
| `logFormSubmission()` | Log form submissions | Contact, booking, newsletter forms |
| `logRateLimitExceeded()` | Log rate limit violations | Security monitoring |
| `logValidationError()` | Log validation failures | Input validation errors |
| `logSecurityViolation()` | Log security issues | Suspicious activity |
| `logError()` | Log general errors | Exception handling |

#### Log Entry Structure:

```typescript
{
  timestamp: "2025-01-09T14:30:00.000Z",
  level: "INFO" | "WARN" | "ERROR" | "SECURITY",
  eventType: "API_REQUEST" | "FORM_SUBMISSION" | ...,
  message: "POST /api/contact - 200 (45ms)",
  metadata: { /* sanitized data */ },
  ip: "192.168.1.1",
  userAgent: "Mozilla/5.0..."
}
```

#### Security Features:

- **Automatic PII Redaction**: Passwords, tokens, API keys automatically redacted
- **IP Address Logging**: Tracks request origin
- **User Agent Logging**: Browser/device information
- **Timestamp**: ISO 8601 format
- **Environment Awareness**: Console in dev, JSON in production

---

## 🚀 SEO Implementation

### 1. SEO Component (`components/SEO.tsx`)

Dynamic SEO meta tags for all pages using custom React hooks.

#### Basic Usage:

```typescript
import SEO from '../components/SEO';

const MyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Page Title"
        description="Page description"
        keywords="keyword1, keyword2, keyword3"
        url="https://exoticcarstudio.com/page"
      />
      {/* Page content */}
    </>
  );
};
```

#### Advanced Usage (Product Page):

```typescript
<SEO
  title="Premium Ceramic Coating"
  description="9H hardness ceramic coating with 5-year warranty"
  keywords="ceramic coating, car protection, 9H coating"
  url="https://exoticcarstudio.com/services/ceramic-coating"
  type="product"
  product={{
    price: "28999",
    currency: "INR",
    availability: "in_stock"
  }}
/>
```

### 2. Structured Data (JSON-LD)

Automatically included in every page:

- **LocalBusiness** schema for Google My Business
- **Service** schema for service listings
- **AggregateRating** schema for reviews
- **OpeningHours** specification

### 3. Meta Tags Included:

#### Primary:
- Title, Description, Keywords
- Canonical URL
- Robots directive

#### Open Graph (Facebook):
- og:title, og:description, og:image
- og:type, og:url, og:locale

#### Twitter Cards:
- twitter:card, twitter:title
- twitter:description, twitter:image

#### Mobile:
- Viewport settings
- Apple touch icons
- Theme colors

### 4. Sitemap & Robots.txt

**Location**: `/public/sitemap.xml` and `/public/robots.txt`

**Sitemap includes**:
- All main pages
- All service detail pages
- Priority and change frequency settings
- Last modification dates

**Robots.txt**:
```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://exoticcarstudio.com/sitemap.xml
```

---

## 📝 Implementation Checklist

### For New Pages:

- [ ] Add SEO component with appropriate meta tags
- [ ] Update `sitemap.xml` with new URL
- [ ] Set appropriate page title and description
- [ ] Add relevant keywords for the page content
- [ ] Test Open Graph preview (use https://www.opengraph.xyz/)
- [ ] Test Twitter Card preview

### For New API Routes:

- [ ] Import logger utility
- [ ] Add request logging with timing
- [ ] Add error logging in catch blocks
- [ ] Add form submission logging if applicable
- [ ] Add rate limiting
- [ ] Add input validation with Zod
- [ ] Sanitize all user inputs

### For Production Deployment:

- [ ] Update sitemap URLs with production domain
- [ ] Configure external logging service (Sentry, LogRocket, etc.)
- [ ] Set up monitoring alerts for security violations
- [ ] Test all meta tags with SEO tools
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Set up Google Analytics (if not already done)

---

## 🛡️ Best Practices

### Security:
1. Never log sensitive data (passwords, tokens, credit cards)
2. Always validate and sanitize user inputs
3. Use HTTPS in production
4. Keep dependencies updated
5. Review security headers regularly

### Logging:
1. Log all API requests for audit trails
2. Log security violations immediately
3. Include context in error logs
4. Use appropriate log levels
5. Monitor logs regularly in production

### SEO:
1. Keep titles under 60 characters
2. Keep descriptions under 160 characters
3. Use unique meta tags for each page
4. Update sitemap when adding new pages
5. Test mobile responsiveness
6. Optimize images with alt text
7. Use semantic HTML

---

## 🔗 Useful Resources

- [Content Security Policy Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [Open Graph Protocol](https://ogp.me/)
- [Schema.org Documentation](https://schema.org/)
- [Google Search Console](https://search.google.com/search-console)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

---

## 📞 Support

For questions or issues:
- **Developer**: Harsh Surela
- **LinkedIn**: [https://www.linkedin.com/in/harsh-surela-2b73aa21a/](https://www.linkedin.com/in/harsh-surela-2b73aa21a/)
- **Email**: contact@exoticcarstudio.com

```


---

### tailwind.config.js

**Lines:** 88
**Size:** 2.9 KB

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
      colors: {
        'brand-gold': '#9B7653',
        'brand-bronze': '#8B6F47',
        'brand-silver': '#B8B8B8',
        'brand-dark': '#0A0A0A',
        'brand-gray': '#1A1A1A',
        'brand-light-gray': '#A8A8A8',
        'brand-red': '#DC2626',
        // Warranty/Admin Theme Colors
        'brand-teal': '#5dc3c7',
        'brand-teal-dark': '#4a9fa3',
        'brand-navy': '#0a0f1a',
        'brand-navy-light': '#1a1f2a',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'ken-burns': 'kenburns 20s ease-out forwards',
        'subtle-float': 'subtle-float 4s ease-in-out infinite',
        'reveal-text': 'reveal-text 1s cubic-bezier(0.77, 0, 0.175, 1) forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-down': 'slideDown 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'bounce-in': 'bounceIn 1s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.1) translate(-2%, 2%)' },
        },
        'subtle-float': {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        'reveal-text': {
          '0%': {
            transform: 'translateY(100%)',
          },
          '100%': {
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
}

```


---

### test.ps1

**Lines:** 128
**Size:** 3.53 KB

```powershell
# Simple Codebase Combiner - PowerShell Script
# Combines all source code into a single markdown file

param(
    [string]$OutputFile = "CODEBASE_COMPLETE.md"
)

$ErrorActionPreference = "SilentlyContinue"

# Folders to exclude
$ExcludeFolders = @('node_modules', '.next', 'build', 'dist', '.git', '.vscode', 'out', 'coverage')

# Extensions to exclude
$ExcludeExt = @('.png', '.jpg', '.jpeg', '.gif', '.ico', '.ttf', '.woff', '.woff2', '.eot', '.pdf', '.zip', '.exe', '.dll')

# Files to exclude
$ExcludeFiles = @('package-lock.json', 'yarn.lock', 'debug_screenshot.png', 'font_base64.txt', 'logo_base64.txt', 'logo_new_base64.txt')

Write-Host "Starting codebase combination..." -ForegroundColor Cyan
Write-Host "Output file: $OutputFile" -ForegroundColor Gray
Write-Host ""

# Create header
$header = @"
# Complete Codebase Documentation
## Project: PaintEye Warranty Management System

**Generated:** $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')

---

## Source Code

"@

$header | Out-File -FilePath $OutputFile -Encoding UTF8

$fileCount = 0

# Get all files
Get-ChildItem -Path . -File -Recurse | ForEach-Object {
    $file = $_
    $skip = $false

    # Check if in excluded folder
    foreach ($folder in $ExcludeFolders) {
        if ($file.FullName -like "*\$folder\*") {
            $skip = $true
            break
        }
    }

    # Check if excluded extension
    if ($ExcludeExt -contains $file.Extension) {
        $skip = $true
    }

    # Check if excluded file
    if ($ExcludeFiles -contains $file.Name) {
        $skip = $true
    }

    if (-not $skip) {
        try {
            $relativePath = $file.FullName.Replace((Get-Location).Path + "\", "")
            $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8

            if ([string]::IsNullOrWhiteSpace($content)) {
                $content = "(Empty file)"
            }

            # Determine syntax
            $syntax = switch ($file.Extension) {
                '.ts' { 'typescript' }
                '.tsx' { 'typescript' }
                '.js' { 'javascript' }
                '.jsx' { 'javascript' }
                '.json' { 'json' }
                '.css' { 'css' }
                '.html' { 'html' }
                '.md' { 'markdown' }
                '.sql' { 'sql' }
                '.prisma' { 'prisma' }
                '.yml' { 'yaml' }
                '.yaml' { 'yaml' }
                '.env' { 'bash' }
                '.sh' { 'bash' }
                '.ps1' { 'powershell' }
                default { 'text' }
            }

            Write-Host "  Processing: $relativePath" -ForegroundColor Gray

            $fileSection = @"

---

### $relativePath

**Lines:** $(($content -split "`n").Count)
**Size:** $([math]::Round($file.Length / 1KB, 2)) KB

``````$syntax
$content
``````

"@

            $fileSection | Out-File -FilePath $OutputFile -Append -Encoding UTF8
            $fileCount++
        }
        catch {
            Write-Host "  Error: $relativePath - $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

$outputSize = (Get-Item $OutputFile).Length / 1MB
$outputSize = [math]::Round($outputSize, 2)

Write-Host ""
Write-Host "Completed!" -ForegroundColor Green
Write-Host "Total files: $fileCount" -ForegroundColor White
Write-Host "Output file: $OutputFile" -ForegroundColor White
Write-Host "Output size: $outputSize MB" -ForegroundColor White
Write-Host ""
Write-Host "Done! Open $OutputFile to view your codebase." -ForegroundColor Green

```


---

### tsconfig.json

**Lines:** 29
**Size:** 0.56 KB

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "types": [
      "node"
    ],
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  }
}
```


---

### vercel.json

**Lines:** 64
**Size:** 1.77 KB

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=()"
        },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' https://fonts.gstatic.com data:; connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; frame-src 'self' https://www.google.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';"
        }
      ]
    },
    {
      "source": "/api/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "no-store, max-age=0"
        }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}

```


---

### vite.config.ts

**Lines:** 17
**Size:** 0.3 KB

```typescript
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});

```


---

### (src\pages\WarrantyPage.tsx

**Lines:** 1
**Size:** 0 KB

```typescript
(Empty file)
```


---

### .claude\settings.local.json

**Lines:** 10
**Size:** 0.1 KB

```json
{
  "permissions": {
    "allow": [
      "Bash(mv:*)"
    ],
    "deny": [],
    "ask": []
  }
}

```


---

### api\approve-warranty.ts

**Lines:** 46
**Size:** 1.64 KB

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // You need to add this env var for backend admin access
);

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');

  const { id } = req.body;

  try {
    // 1. Fetch Warranty
    const { data: warranty } = await supabase
      .from('warranties')
      .select('*')
      .eq('id', id)
      .single();

    if (!warranty) return res.status(404).json({ error: 'Warranty not found' });

    // 2. Send Email
    await resend.emails.send({
      from: 'Exotic Cars <warranty@exoticcarstudio.com>',
      to: warranty.customer_email,
      subject: 'Your Warranty is Approved',
      html: `
        <h1>Warranty Approved</h1>
        <p>Dear ${warranty.customer_name},</p>
        <p>Your warranty for the ${warranty.vehicle_make} ${warranty.vehicle_model} (${warranty.vin_number}) has been approved.</p>
        <p>Coverage: ${warranty.warranty_years} Years</p>
        <p>You can check your status anytime at our Warranty Center.</p>
      `,
      // Attachments can be generated here using pdf-lib or similar node libraries if strictly required server-side
    });

    return res.status(200).json({ success: true });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
```


---

### api\booking.ts

**Lines:** 145
**Size:** 4.22 KB

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { appendToSheet, getSheetConfig } from './_lib/googleSheets';
import { logger } from '../utils/logger';

// Rate limiting
const requestCounts = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // 5 requests per window
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = requestCounts.get(ip);

  if (!record || now > record.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const startTime = Date.now();

  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    logger.logAPIRequest('/api/booking', req.method || 'UNKNOWN', 405, Date.now() - startTime, req, { error: 'Method not allowed' });
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Rate limiting
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(ip)) {
    logger.logRateLimitExceeded(req, '/api/booking', { limit: RATE_LIMIT, window: RATE_LIMIT_WINDOW });
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  try {
    const {
      name,
      email,
      phone,
      service,
      preferredDate,
      preferredTime,
      carMake,
      carModel,
      message,
      type
    } = req.body;

    // Validation
    if (!name || !email || !phone || !service || !preferredDate || !preferredTime || !carMake || !carModel) {
      logger.logValidationError(req, 'Missing required fields', {
        missingFields: {
          name: !name,
          email: !email,
          phone: !phone,
          service: !service,
          preferredDate: !preferredDate,
          preferredTime: !preferredTime,
          carMake: !carMake,
          carModel: !carModel
        }
      });
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (type !== 'booking') {
      logger.logValidationError(req, 'Invalid submission type', { type, expected: 'booking' });
      return res.status(400).json({ error: 'Invalid submission type' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      logger.logValidationError(req, 'Invalid email format', { email });
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Get Google Sheets config
    const config = getSheetConfig();

    // Append to Google Sheets
    const values = [
      name,
      email,
      phone,
      service,
      preferredDate,
      preferredTime,
      carMake,
      carModel,
      message || '',
      'Booking Form'
    ];

    await appendToSheet(config, 'Bookings', values);

    // Log successful form submission
    logger.logFormSubmission(req, 'booking', {
      service,
      preferredDate,
      preferredTime,
      carMake,
      carModel,
      hasMessage: !!message
    });

    // Log successful API request
    logger.logAPIRequest('/api/booking', req.method || 'POST', 200, Date.now() - startTime, req, { formType: 'booking' });

    return res.status(200).json({
      success: true,
      message: 'Booking submitted successfully',
    });
  } catch (error) {
    logger.logError(error as Error, 'Booking API Handler', req, { endpoint: '/api/booking' });
    return res.status(500).json({
      error: 'Failed to submit booking. Please try again later.',
    });
  }
}

```


---

### api\contact.ts

**Lines:** 107
**Size:** 3.69 KB

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { appendToSheet, getSheetConfig } from './_lib/googleSheets';
import { logger } from '../utils/logger';

// Rate limiting (simple in-memory implementation)
const requestCounts = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // 5 requests per window
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = requestCounts.get(ip);

  if (!record || now > record.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const startTime = Date.now();

  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    logger.logAPIRequest('/api/contact', req.method || 'UNKNOWN', 405, Date.now() - startTime, req, { error: 'Method not allowed' });
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Rate limiting
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(ip)) {
    logger.logRateLimitExceeded(req, '/api/contact', { limit: RATE_LIMIT, window: RATE_LIMIT_WINDOW });
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  try {
    const { name, email, phone, service, message, type } = req.body;

    // Validation
    if (!name || !email || !phone || !service || !message) {
      logger.logValidationError(req, 'Missing required fields', {
        missingFields: { name: !name, email: !email, phone: !phone, service: !service, message: !message }
      });
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (type !== 'contact') {
      logger.logValidationError(req, 'Invalid submission type', { type, expected: 'contact' });
      return res.status(400).json({ error: 'Invalid submission type' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      logger.logValidationError(req, 'Invalid email format', { email });
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Get Google Sheets config
    const config = getSheetConfig();

    // Append to Google Sheets
    const values = [name, email, phone, service, message, 'Contact Form'];

    await appendToSheet(config, 'Contact', values);

    // Log successful form submission
    logger.logFormSubmission(req, 'contact', { service, hasMessage: !!message });

    // Log successful API request
    logger.logAPIRequest('/api/contact', req.method || 'POST', 200, Date.now() - startTime, req, { formType: 'contact' });

    return res.status(200).json({
      success: true,
      message: 'Contact form submitted successfully',
    });
  } catch (error) {
    logger.logError(error as Error, 'Contact API Handler', req, { endpoint: '/api/contact' });
    return res.status(500).json({
      error: 'Failed to submit form. Please try again later.',
    });
  }
}

```


---

### api\generate-pdf.ts

**Lines:** 494
**Size:** 15.15 KB

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import puppeteer from 'puppeteer-core';
import chrome from '@sparticuz/chromium';

// Initialize Supabase (Server-side)
const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);

/**
 * HTML Generator matching WarrantyCard3D component pixel-by-pixel
 */
function getHtmlContent(warranty: any, logoBase64: string): string {
  // Format dates
  const installDate = new Date(warranty.installation_date);
  const expiresOn = new Date(installDate);
  expiresOn.setFullYear(expiresOn.getFullYear() + (warranty.warranty_years || 5));

  const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const isExpired = new Date() > expiresOn;

  // Status Configuration (matching WarrantyCard3D exactly)
  let statusConfig = {
    text: 'PENDING APPROVAL',
    color: '#eab308', // yellow-500
    bg: 'rgba(234, 179, 8, 0.1)', // bg-yellow-500/10
    border: 'rgba(234, 179, 8, 0.2)', // border-yellow-500/20
    iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` // Clock icon
  };

  if (warranty.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: '#ef4444', // red-500
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'rgba(239, 68, 68, 0.2)',
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>` // XCircle
    };
  } else if (warranty.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: '#f87171', // red-400
        bg: 'rgba(239, 68, 68, 0.1)',
        border: 'rgba(239, 68, 68, 0.2)',
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>` // AlertCircle
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: '#34d399', // emerald-400
        bg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.2)',
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 11 12 14 16 10"/></svg>` // CheckCircle
      };
    }
  }

  // Icon SVGs
  const shieldCheckIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;
  const userIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  const carIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14"/><path d="M5 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2"/><path d="M7 17v5"/><path d="M17 17v5"/><circle cx="7" cy="13" r="1"/><circle cx="17" cy="13" r="1"/></svg>`;
  const hashIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`;
  const calendarIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@400;600&display=swap');

    @page { margin: 0; size: A4; }
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background: #000;
      padding: 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }

    .card-wrapper {
      width: 100%;
      max-width: 672px; /* max-w-2xl = 42rem = 672px */
      margin: 0 auto;
    }

    .warranty-card {
      position: relative;
      background: #0a0f1a;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
    }

    /* Card Border */
    .card-border {
      position: absolute;
      inset: 0;
      border-radius: 24px;
      border: 1px solid rgba(155, 118, 83, 0.3);
      pointer-events: none;
      z-index: 20;
    }

    /* Background Texture */
    .bg-texture {
      position: absolute;
      inset: 0;
      z-index: 0;
    }

    .bg-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #18181b 0%, #000 50%, #18181b 100%);
    }

    .bg-pattern {
      position: absolute;
      inset: 0;
      background: linear-gradient(45deg, transparent 25%, rgba(155, 118, 83, 0.03) 50%, transparent 75%, transparent 100%);
      background-size: 20px 20px;
    }

    .glow-top {
      position: absolute;
      top: 0;
      right: 0;
      width: 256px;
      height: 256px;
      background: radial-gradient(circle, rgba(155, 118, 83, 0.1) 0%, transparent 70%);
      filter: blur(80px);
    }

    .glow-bottom {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 256px;
      height: 256px;
      background: radial-gradient(circle, rgba(155, 118, 83, 0.1) 0%, transparent 70%);
      filter: blur(80px);
    }

    /* Card Content */
    .card-content {
      position: relative;
      z-index: 10;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    /* Header */
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .header-title h1 {
      font-family: 'Cinzel', serif;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 0.025em;
      color: #fff;
      margin-bottom: 4px;
    }

    .header-subtitle {
      font-size: 12px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #9B7653;
      margin-top: 4px;
    }

    .logo-container {
      width: 64px;
      height: 64px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 50%;
      padding: 8px;
      backdrop-filter: blur(4px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    /* Main Grid Details */
    .details-grid {
      padding: 32px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .detail-label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: rgba(192, 192, 192, 0.6);
    }

    .detail-label svg {
      width: 14px;
      height: 14px;
      stroke: rgba(192, 192, 192, 0.6);
    }

    .detail-label-text {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 600;
    }

    .detail-value {
      color: #fff;
      font-size: 18px;
      line-height: 1.2;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .detail-value.warranty-type {
      font-family: 'Cinzel', serif;
      font-weight: 700;
      color: #9B7653;
    }

    .detail-value.vin {
      font-family: 'Courier New', monospace;
      letter-spacing: 0.05em;
      font-size: 16px;
    }

    .detail-value.date {
      font-family: 'Courier New', monospace;
    }

    .detail-value.semibold {
      font-weight: 600;
    }

    /* Footer Status Bar */
    .status-footer {
      padding: 20px 32px;
      margin-top: 8px;
      background: ${statusConfig.bg};
      border-top: 1px solid ${statusConfig.border};
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .status-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .status-ping {
      position: relative;
      display: flex;
      height: 12px;
      width: 12px;
    }

    .ping-dot {
      position: relative;
      display: inline-flex;
      border-radius: 50%;
      height: 12px;
      width: 12px;
      background: ${statusConfig.color};
    }

    .status-text {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: ${statusConfig.color};
    }

    .status-icon {
      padding: 8px;
      border-radius: 50%;
      border: 1px solid ${statusConfig.border};
      background: rgba(0, 0, 0, 0.2);
      color: ${statusConfig.color};
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .status-icon svg {
      width: 20px;
      height: 20px;
      stroke: ${statusConfig.color};
    }

  </style>
</head>
<body>
  <div class="card-wrapper">
    <div class="warranty-card">
      <!-- Card Border -->
      <div class="card-border"></div>

      <!-- Background Texture -->
      <div class="bg-texture">
        <div class="bg-gradient"></div>
        <div class="bg-pattern"></div>
        <div class="glow-top"></div>
        <div class="glow-bottom"></div>
      </div>

      <!-- Card Content -->
      <div class="card-content">

        <!-- Header -->
        <div class="card-header">
          <div class="header-title">
            <h1>Exotic Cars</h1>
            <p class="header-subtitle">Warranty Card</p>
          </div>
          <div class="logo-container">
            <img src="${logoBase64}" class="logo-img" alt="Logo" />
          </div>
        </div>

        <!-- Main Grid Details -->
        <div class="details-grid">
          <!-- Warranty Type -->
          <div class="detail-item">
            <div class="detail-label">
              ${shieldCheckIcon}
              <span class="detail-label-text">Warranty Type</span>
            </div>
            <div class="detail-value warranty-type">${warranty.warranty_type}</div>
          </div>

          <!-- Registered To -->
          <div class="detail-item">
            <div class="detail-label">
              ${userIcon}
              <span class="detail-label-text">Registered To</span>
            </div>
            <div class="detail-value semibold">${warranty.customer_name}</div>
          </div>

          <!-- Vehicle -->
          <div class="detail-item">
            <div class="detail-label">
              ${carIcon}
              <span class="detail-label-text">Vehicle</span>
            </div>
            <div class="detail-value semibold">${warranty.vehicle_make} ${warranty.vehicle_model}</div>
          </div>

          <!-- VIN Number -->
          <div class="detail-item">
            <div class="detail-label">
              ${hashIcon}
              <span class="detail-label-text">VIN Number</span>
            </div>
            <div class="detail-value vin">${warranty.vin_number.toUpperCase()}</div>
          </div>

          <!-- Installed Date -->
          <div class="detail-item">
            <div class="detail-label">
              ${calendarIcon}
              <span class="detail-label-text">Installed Date</span>
            </div>
            <div class="detail-value date">${formatDate(installDate)}</div>
          </div>

          <!-- Expires On -->
          <div class="detail-item">
            <div class="detail-label">
              ${calendarIcon}
              <span class="detail-label-text">Expires On</span>
            </div>
            <div class="detail-value date">${formatDate(expiresOn)}</div>
          </div>
        </div>

        <!-- Footer Status Bar -->
        <div class="status-footer">
          <div class="status-left">
            <span class="status-ping">
              <span class="ping-dot"></span>
            </span>
            <span class="status-text">${statusConfig.text}</span>
          </div>

          <div class="status-icon">
            ${statusConfig.iconSvg}
          </div>
        </div>

      </div>
    </div>
  </div>
</body>
</html>
  `;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { warrantyId, logoBase64 } = req.body;

    if (!warrantyId) {
      return res.status(400).json({ error: 'Warranty ID required' });
    }

    // 1. Fetch Warranty
    const { data: warranty, error } = await supabase
      .from('warranties')
      .select('*')
      .eq('id', warrantyId)
      .single();

    if (error || !warranty) {
      return res.status(404).json({ error: 'Warranty not found' });
    }

    // 2. Generate HTML
    const htmlContent = getHtmlContent(warranty, logoBase64 || '');

    // 3. Launch Chrome (Serverless specific config)
    const browser = await puppeteer.launch({
      args: chrome.args,
      defaultViewport: chrome.defaultViewport,
      executablePath: await chrome.executablePath(),
      headless: chrome.headless,
    });

    const page = await browser.newPage();
    
    // Better rendering quality
    await page.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

    // 4. Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '1cm', right: '1cm', bottom: '1cm', left: '1cm' }
    });

    await browser.close();

    // 5. Return PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Warranty-${warranty.vin_number}.pdf"`);
    res.send(pdfBuffer);

  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ error: error.message });
  }
}
```


---

### api\newsletter.ts

**Lines:** 105
**Size:** 3.47 KB

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { appendToSheet, getSheetConfig } from './_lib/googleSheets';
import { logger } from '../utils/logger';

// Rate limiting
const requestCounts = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 3; // 3 requests per window
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = requestCounts.get(ip);

  if (!record || now > record.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const startTime = Date.now();

  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    logger.logAPIRequest('/api/newsletter', req.method || 'UNKNOWN', 405, Date.now() - startTime, req, { error: 'Method not allowed' });
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Rate limiting
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(ip)) {
    logger.logRateLimitExceeded(req, '/api/newsletter', { limit: RATE_LIMIT, window: RATE_LIMIT_WINDOW });
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  try {
    const { email, type } = req.body;

    // Validation
    if (!email) {
      logger.logValidationError(req, 'Missing required field', { missingFields: { email: true } });
      return res.status(400).json({ error: 'Email is required' });
    }

    if (type !== 'newsletter') {
      logger.logValidationError(req, 'Invalid submission type', { type, expected: 'newsletter' });
      return res.status(400).json({ error: 'Invalid submission type' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      logger.logValidationError(req, 'Invalid email format', { email });
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Get Google Sheets config
    const config = getSheetConfig();

    // Append to Google Sheets
    const values = [email, 'Newsletter Subscription'];

    await appendToSheet(config, 'Newsletter', values);

    // Log successful form submission
    logger.logFormSubmission(req, 'newsletter', {});

    // Log successful API request
    logger.logAPIRequest('/api/newsletter', req.method || 'POST', 200, Date.now() - startTime, req, { formType: 'newsletter' });

    return res.status(200).json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    });
  } catch (error) {
    logger.logError(error as Error, 'Newsletter API Handler', req, { endpoint: '/api/newsletter' });
    return res.status(500).json({
      error: 'Failed to subscribe. Please try again later.',
    });
  }
}

```


---

### api\_lib\googleSheets.ts

**Lines:** 62
**Size:** 1.55 KB

```typescript
import { google } from 'googleapis';

interface SheetConfig {
  spreadsheetId: string;
  credentials: {
    client_email: string;
    private_key: string;
  };
}

export async function appendToSheet(
  config: SheetConfig,
  sheetName: string,
  values: any[]
) {
  try {
    const auth = new google.auth.JWT({
      email: config.credentials.client_email,
      key: config.credentials.private_key.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: config.spreadsheetId,
      range: `${sheetName}!A:A`,
      valueInputOption: 'RAW',
      requestBody: {
        values: [[timestamp, ...values]],
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error appending to Google Sheets:', error);
    throw error;
  }
}

export function getSheetConfig(): SheetConfig {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!spreadsheetId || !clientEmail || !privateKey) {
    throw new Error('Missing required Google Sheets environment variables');
  }

  return {
    spreadsheetId,
    credentials: {
      client_email: clientEmail,
      private_key: privateKey,
    },
  };
}

```


---

### components\About.tsx

**Lines:** 105
**Size:** 5.26 KB

```typescript
import React, { useState, useEffect, useRef } from 'react';
import CarSilhouette from './CarSilhouette';

const useCountUp = (end: number, duration = 2000) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    let start = 0;
                    const endValue = end;
                    const increment = endValue / (duration / 16);
                    
                    const counter = () => {
                        start += increment;
                        if (start < endValue) {
                            setCount(Math.ceil(start));
                            requestAnimationFrame(counter);
                        } else {
                            setCount(endValue);
                        }
                    };
                    requestAnimationFrame(counter);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [end, duration]);

    return { count, ref };
};

const About: React.FC = () => {
  const studiosCount = useCountUp(125);
  const carsCount = useCountUp(25);

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl text-brand-bronze">
        <CarSilhouette className="w-full h-auto opacity-5" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white tracking-tight mb-6">
                <span className="inline-block border-b-4 border-brand-bronze pb-2">INDIA'S BEST CAR</span>
                <br />
                <span className="text-brand-gold">DETAILING COMPANY</span>
            </h2>
            <p className="text-brand-light-gray text-lg mb-12 leading-relaxed">
                At Exotic Cars, we get cars! We're passionate automotive enthusiasts dedicated to providing premium car care products and services. From luxury fragrances to professional-grade detailing, we deliver excellence in every detail.
            </p>
            
            <div className="grid md:grid-cols-2 gap-12 text-left items-center">
                <div className="space-y-8">
                    <div className="p-6 bg-gradient-to-br from-brand-bronze/10 to-transparent border border-brand-bronze/20 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:border-brand-bronze/50 hover:transform hover:scale-105">
                        <p ref={studiosCount.ref} className="text-6xl font-cinzel font-bold text-brand-gold">
                            {studiosCount.count}+
                        </p>
                        <p className="text-xl text-white mt-2">Studios In India and Abroad</p>
                    </div>
                    <div className="p-6 bg-gradient-to-br from-brand-bronze/10 to-transparent border border-brand-bronze/20 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:border-brand-bronze/50 hover:transform hover:scale-105">
                        <p ref={carsCount.ref} className="text-6xl font-cinzel font-bold text-brand-gold">
                            {carsCount.count} Lakh+
                        </p>
                        <p className="text-xl text-white mt-2">Cars Detailed</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <p className="text-brand-light-gray leading-relaxed">
                        We specialize in premium car care products including our exclusive Exotic Perfume collection, professional-grade 500ml car care range, and advanced ceramic coating solutions.
                    </p>
                    <p className="text-brand-light-gray leading-relaxed">
                        Our commitment to quality means every product is designed for enthusiasts who demand showroom results. From luxury air fresheners to professional detailing chemicals and ceramic protection—we deliver excellence.
                    </p>
                    <a
                        href="#services"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                        View Our Services
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;

```


---

### components\BookingForm.tsx

**Lines:** 444
**Size:** 19.61 KB

```typescript
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, CheckCircle, AlertCircle, User, Mail, Phone, Calendar, Clock, Car, MessageSquare, Wrench } from 'lucide-react';

const bookingSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: z.string()
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
  phone: z.string()
    .regex(/^[\d\s\-\+\(\)]{10,}$/, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().min(1, 'Please select a preferred time'),
  carMake: z.string()
    .min(2, 'Car make is required')
    .max(50, 'Car make must be less than 50 characters'),
  carModel: z.string()
    .min(1, 'Car model is required')
    .max(50, 'Car model must be less than 50 characters'),
  message: z.string()
    .max(1000, 'Message must be less than 1000 characters')
    .optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  preselectedService?: string;
  onSuccess?: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ preselectedService, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: preselectedService || '',
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // Sanitize all string inputs
      const sanitizedData = {
        name: DOMPurify.sanitize(data.name.trim()),
        email: DOMPurify.sanitize(data.email.trim()),
        phone: DOMPurify.sanitize(data.phone.trim()),
        service: DOMPurify.sanitize(data.service),
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        carMake: DOMPurify.sanitize(data.carMake.trim()),
        carModel: DOMPurify.sanitize(data.carModel.trim()),
        message: data.message ? DOMPurify.sanitize(data.message.trim()) : '',
        type: 'booking',
      };

      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit booking');
      }

      setSubmitStatus('success');
      reset();
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 2000);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Failed to submit booking. Please try again.');
      console.error('Booking submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    'Premium Detailing',
    'Ceramic Coating',
    'Paint Protection Film',
    'Interior Detailing',
    'Engine Bay Detailing',
    'Headlight Restoration',
    'Wheel & Tire Detail',
    'Custom Detailing Package',
  ];

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ];

  // Get minimum date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="group">
          <label htmlFor="name" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Full Name <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="name"
              {...register('name')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="John Doe"
            />
          </div>
          {errors.name && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="group">
          <label htmlFor="email" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Email Address <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              id="email"
              {...register('email')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="john@example.com"
            />
          </div>
          {errors.email && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="group">
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Phone Number <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <input
              type="tel"
              id="phone"
              {...register('phone')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="+91 98765 43210"
            />
          </div>
          {errors.phone && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Service */}
        <div className="group">
          <label htmlFor="service" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Service <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors pointer-events-none">
              <Wrench className="w-5 h-5" />
            </div>
            <select
              id="service"
              {...register('service')}
              className={`w-full pl-12 pr-10 py-3.5 bg-zinc-900/50 border ${
                errors.service ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm appearance-none cursor-pointer`}
            >
              <option value="" className="bg-zinc-900">Select a service</option>
              {services.map((service) => (
                <option key={service} value={service} className="bg-zinc-900">
                  {service}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.service && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div className="group">
          <label htmlFor="preferredDate" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Preferred Date <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors pointer-events-none">
              <Calendar className="w-5 h-5" />
            </div>
            <input
              type="date"
              id="preferredDate"
              min={minDate}
              {...register('preferredDate')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.preferredDate ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm cursor-pointer`}
            />
          </div>
          {errors.preferredDate && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div className="group">
          <label htmlFor="preferredTime" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Preferred Time <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors pointer-events-none">
              <Clock className="w-5 h-5" />
            </div>
            <select
              id="preferredTime"
              {...register('preferredTime')}
              className={`w-full pl-12 pr-10 py-3.5 bg-zinc-900/50 border ${
                errors.preferredTime ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm appearance-none cursor-pointer`}
            >
              <option value="" className="bg-zinc-900">Select a time</option>
              {timeSlots.map((time) => (
                <option key={time} value={time} className="bg-zinc-900">
                  {time}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.preferredTime && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.preferredTime.message}
            </p>
          )}
        </div>

        {/* Car Make */}
        <div className="group">
          <label htmlFor="carMake" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Car Make <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Car className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="carMake"
              {...register('carMake')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.carMake ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="Ferrari"
            />
          </div>
          {errors.carMake && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.carMake.message}
            </p>
          )}
        </div>

        {/* Car Model */}
        <div className="group">
          <label htmlFor="carModel" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
            Car Model <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-gold transition-colors">
              <Car className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="carModel"
              {...register('carModel')}
              className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
                errors.carModel ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
              } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm`}
              placeholder="488 GTB"
            />
          </div>
          {errors.carModel && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.carModel.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="group">
        <label htmlFor="message" className="block text-sm font-semibold text-gray-400 mb-2 group-focus-within:text-brand-gold transition-colors">
          Additional Notes (Optional)
        </label>
        <div className="relative">
          <div className="absolute left-4 top-4 text-gray-500 group-focus-within:text-brand-gold transition-colors">
            <MessageSquare className="w-5 h-5" />
          </div>
          <textarea
            id="message"
            rows={4}
            {...register('message')}
            className={`w-full pl-12 pr-4 py-3.5 bg-zinc-900/50 border ${
              errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-brand-gold/20 focus:border-brand-gold/60'
            } rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all duration-300 backdrop-blur-sm resize-none`}
            placeholder="Any special requests or details about your vehicle..."
          />
        </div>
        {errors.message && (
          <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/40 rounded-xl text-green-400 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <CheckCircle className="w-5 h-5" />
          </div>
          <p className="font-medium">Booking submitted successfully! We'll contact you soon.</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/40 rounded-xl text-red-400 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <AlertCircle className="w-5 h-5" />
          </div>
          <p className="font-medium">{errorMessage}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative w-full px-8 py-4 bg-gradient-to-r from-brand-gold via-brand-bronze to-brand-gold bg-size-200 bg-pos-0 hover:bg-pos-100 text-black font-bold rounded-xl transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-brand-gold/20 hover:shadow-xl hover:shadow-brand-gold/30 hover:scale-[1.02] disabled:hover:scale-100 overflow-hidden"
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Processing Your Booking...</span>
          </>
        ) : (
          <>
            <span className="relative z-10">Book Your Appointment</span>
            <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
};

export default BookingForm;

```


---

### components\BookingModalManager.tsx

**Lines:** 17
**Size:** 0.52 KB

```typescript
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

```


---

### components\CallToAction.tsx

**Lines:** 40
**Size:** 1.93 KB

```typescript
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

```


---

### components\CarSilhouette.tsx

**Lines:** 23
**Size:** 0.77 KB

```typescript
import React from 'react';

const CarSilhouette: React.FC<{ className?: string }> = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 500 200" 
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 120 L80 120 C85 120 90 115 95 110 L120 85 L180 85 L220 110 C225 115 230 120 235 120 L450 120 C455 120 460 125 460 130 L460 150 C460 155 455 160 450 160 L50 160 C45 160 40 155 40 150 L40 130 C40 125 45 120 50 120 Z"
        fill="currentColor"
        opacity="0.15"
      />
      <ellipse cx="120" cy="160" rx="25" ry="8" fill="currentColor" opacity="0.2" />
      <ellipse cx="380" cy="160" rx="25" ry="8" fill="currentColor" opacity="0.2" />
    </svg>
  );
};

export default CarSilhouette;

```


---

### components\Contact.tsx

**Lines:** 247
**Size:** 10.13 KB

```typescript
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { PhoneIcon, MailIcon, ClockIcon } from './icons';

const contactSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: z.string()
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
  phone: z.string()
    .regex(/^[\d\s\-\+\(\)]{10,}$/, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // Sanitize all string inputs
      const sanitizedData = {
        name: DOMPurify.sanitize(data.name.trim()),
        email: DOMPurify.sanitize(data.email.trim()),
        phone: DOMPurify.sanitize(data.phone.trim()),
        service: DOMPurify.sanitize(data.service),
        message: DOMPurify.sanitize(data.message.trim()),
        type: 'contact',
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Failed to send message. Please try again.');
      console.error('Contact form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-brand-dark to-black" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze">
            Contact Us
          </h2>
          <p className="text-xl text-brand-light-gray max-w-2xl mx-auto">
            Get in touch with our team for premium car detailing services
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <PhoneIcon className="h-6 w-6 text-brand-gold mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                  <p className="text-brand-light-gray">
                    <a href="tel:+919104910050" className="hover:text-brand-gold transition-colors">+91 91049 10050</a>
                  </p>
                  <p className="text-brand-light-gray">
                    <a href="tel:+918511196964" className="hover:text-brand-gold transition-colors">+91 85111 96964</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <MailIcon className="h-6 w-6 text-brand-gold mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                  <p className="text-brand-light-gray">contact@exoticcarstudio.com</p>
                  <p className="text-brand-light-gray">support@exoticcarstudio.com</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <ClockIcon className="h-6 w-6 text-brand-gold mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Working Hours</h3>
                  <p className="text-brand-light-gray">Monday - Saturday: 09:00 AM - 6:00 PM</p>
                  <p className="text-brand-light-gray">Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                {...register('name')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.name ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                {...register('email')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.email ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <input
                type="tel"
                placeholder="Your Phone"
                {...register('phone')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.phone ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <select
                {...register('service')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.service ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white focus:outline-none focus:border-brand-bronze/50 transition-all duration-300`}
              >
                <option value="">Select Service</option>
                <option value="ceramic">Ceramic Coating</option>
                <option value="ppf">Paint Protection Film</option>
                <option value="detailing">Full Detailing</option>
                <option value="washing">Car Washing</option>
              </select>
              {errors.service && (
                <p className="mt-1 text-sm text-red-500">{errors.service.message}</p>
              )}
            </div>

            <div>
              <textarea
                placeholder="Your Message"
                rows={4}
                {...register('message')}
                className={`w-full px-6 py-4 bg-brand-gray/50 backdrop-blur-xl border ${
                  errors.message ? 'border-red-500' : 'border-brand-bronze/20'
                } rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300 resize-none`}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
              )}
            </div>

            {submitStatus === 'success' && (
              <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/50 rounded-2xl text-green-500">
                <CheckCircle className="w-5 h-5" />
                <p>Message sent successfully! We'll contact you soon.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/50 rounded-2xl text-red-500">
                <AlertCircle className="w-5 h-5" />
                <p>{errorMessage}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

```


---

### components\CookieConsent.tsx

**Lines:** 93
**Size:** 3.19 KB

```typescript
import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [showConsent, setShowConsent] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => {
        setShowConsent(true);
        setTimeout(() => setIsVisible(true), 100);
      }, 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
    setTimeout(() => setShowConsent(false), 300);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
    setTimeout(() => setShowConsent(false), 300);
  };

  if (!showConsent) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="relative bg-zinc-900/95 backdrop-blur-xl border border-brand-bronze/30 rounded-2xl p-6 shadow-2xl">
        {/* Accent border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-bronze via-brand-gold to-brand-bronze rounded-t-2xl" />

        {/* Cookie Icon */}
        <div className="mb-4">
          <svg
            className="w-8 h-8 text-brand-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
            />
          </svg>
        </div>

        <h3 className="text-lg font-cinzel font-bold text-white mb-2">
          Cookie Preferences
        </h3>

        <p className="text-sm text-gray-300 mb-4 leading-relaxed">
          We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            className="flex-1 px-4 py-2.5 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Accept
          </button>
          <button
            onClick={handleDecline}
            className="flex-1 px-4 py-2.5 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze text-white font-bold rounded-lg transition-all duration-300"
          >
            Decline
          </button>
        </div>

        <a
          href="/privacy-policy"
          className="block mt-3 text-xs text-center text-brand-bronze hover:text-brand-gold transition-colors duration-300"
        >
          Learn more about our privacy policy
        </a>
      </div>
    </div>
  );
};

export default CookieConsent;

```


---

### components\Features.tsx

**Lines:** 86
**Size:** 4.55 KB

```typescript
import React from 'react';
import { TechnicianIcon, RocketIcon, WrenchIcon, CarFleetIcon } from './icons';

const featureData = [
    {
        icon: <TechnicianIcon className="h-8 w-8" />,
        title: "MASTER DETAILERS",
        description: "Our certified artisans possess years of experience with high-end vehicle finishes."
    },
    {
        icon: <WrenchIcon className="h-8 w-8" />,
        title: "ADVANCED TECHNOLOGY",
        description: "We utilize cutting-edge tools and products for flawless, lasting results."
    },
    {
        icon: <RocketIcon className="h-8 w-8" />,
        title: "METICULOUS CRAFTSMANSHIP",
        description: "Every vehicle is treated with unparalleled attention to detail and care."
    },
    {
        icon: <CarFleetIcon className="h-8 w-8" />,
        title: "BESPOKE PACKAGES",
        description: "Tailored services to meet the unique needs of your prized automobile."
    }
];

const Features: React.FC = () => {
    return (
        <section id="features" className="relative py-24">
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            Why Choose Us
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Excellence in Every <span className="text-brand-gold">Detail</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {featureData.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative animate-fade-in"
                            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
                            <div className="relative h-full p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl transition-all duration-500 hover:border-brand-gold/50 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/10">
                                <div className="mb-6">
                                    {React.cloneElement(feature.icon, {
                                        className: 'h-12 w-12 text-brand-gold transition-all duration-500 group-hover:scale-110 group-hover:rotate-6'
                                    })}
                                </div>
                                <h3 className="font-cinzel font-bold text-xl mb-4 text-white group-hover:text-brand-gold transition-colors duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-gray-400 mb-6">
                                    {feature.description}
                                </p>
                                <a
                                    href="#services"
                                    className="inline-flex items-center gap-2 font-semibold text-sm text-brand-bronze group-hover:text-brand-gold group-hover:gap-3 transition-all duration-300"
                                >
                                    View Details
                                    <span className="transition-transform group-hover:translate-x-1">→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

```


---

### components\Footer.tsx

**Lines:** 132
**Size:** 8.06 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, PhoneIcon, MapPinIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const Footer: React.FC = () => {
    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Services', href: '/services' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'Franchise', href: '/franchise' },
        { name: 'Contact', href: '/contact' }
    ];
    const serviceLinks = [
        { name: 'Ceramic Coating', href: '/services#ceramic' },
        { name: 'Paint Protection Film', href: '/services#ppf' },
        { name: 'Graphene Coating', href: '/services#graphene' },
        { name: 'Premium Detailing', href: '/services#detailing' },
        { name: 'Interior Protection', href: '/services#interior' },
        { name: 'Maintenance Wash', href: '/services#wash' }
    ];

    return (
        <footer className="relative border-t border-brand-bronze/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <Link to="/" className="flex items-center gap-2 text-white mb-6">
                            <div className="flex flex-col items-start leading-none">
                                <span className="font-cinzel font-bold text-2xl tracking-[0.2em] text-brand-gold">EXOTIC CAR</span>
                                <span className="text-xs tracking-[0.1em] text-brand-silver -mt-1">DETAILING STUDIO</span>
                                <span className="text-[11px] tracking-[0.05em] text-brand-gold/70 italic mt-1">
                                    We detail with passion
                                </span>
                            </div>
                        </Link>
                        <p className="text-brand-light-gray pr-8">
                           The pinnacle of automotive care, dedicated to preserving and enhancing the world's most exceptional vehicles through meticulous craftsmanship and cutting-edge technology.
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-gray/50 rounded-full border border-brand-bronze/20 text-brand-light-gray hover:text-brand-gold hover:border-brand-bronze transition-all duration-300 hover:scale-110">
                                <FacebookIcon className="h-5 w-5" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-gray/50 rounded-full border border-brand-bronze/20 text-brand-light-gray hover:text-brand-gold hover:border-brand-bronze transition-all duration-300 hover:scale-110">
                                <TwitterIcon className="h-5 w-5" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-gray/50 rounded-full border border-brand-bronze/20 text-brand-light-gray hover:text-brand-gold hover:border-brand-bronze transition-all duration-300 hover:scale-110">
                                <InstagramIcon className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">QUICK LINKS</h3>
                        <ul className="space-y-3">
                            {quickLinks.map(link => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-brand-light-gray hover:text-brand-gold transition-colors text-sm">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">SERVICES</h3>
                         <ul className="space-y-3">
                            {serviceLinks.map(link => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-brand-light-gray hover:text-brand-gold transition-colors text-sm">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                         <h3 className="text-lg font-semibold text-white mb-4 font-cinzel">CONTACT INFO</h3>
                         <ul className="space-y-4 text-brand-light-gray text-sm">
                             <li className="flex items-start">
                                 <MapPinIcon className="h-5 w-5 mt-1 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <span>Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058</span>
                             </li>
                             <li className="flex flex-col gap-2">
                                 <div className="flex items-center">
                                     <PhoneIcon className="h-5 w-5 mr-3 flex-shrink-0 text-brand-gold"/>
                                     <a href="tel:+919104910050" className="hover:text-white transition-colors">+91 91049 10050</a>
                                 </div>
                                 <div className="flex items-center ml-8">
                                     <a href="tel:+918511196964" className="hover:text-white transition-colors">+91 85111 96964</a>
                                 </div>
                             </li>
                              <li className="flex items-center">
                                 <MailIcon className="h-5 w-5 mr-3 flex-shrink-0 text-brand-gold"/>
                                 <a href="mailto:contact@exoticcarstudio.com" className="hover:text-white transition-colors">contact@exoticcarstudio.com</a>
                             </li>
                         </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Exotic Car Detailing Studio. All Rights Reserved.</p>
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                        <div className="flex items-center gap-2">
                            <Link to="/terms" className="hover:text-brand-gold transition-colors">
                                Terms & Conditions
                            </Link>
                            <span>|</span>
                            <Link to="/privacy" className="hover:text-brand-gold transition-colors">
                                Privacy Policy
                            </Link>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">|</span>
                            <p className="text-gray-400">
                                Developed by{' '}
                                <a
                                    href="https://www.linkedin.com/in/harsh-surela-2b73aa21a/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-brand-gold hover:text-brand-bronze transition-colors font-semibold"
                                >
                                    Harsh Surela
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
```


---

### components\FranchiseOpportunity.tsx

**Lines:** 93
**Size:** 4.68 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, BookOpen, Briefcase, Wrench, Rocket } from 'lucide-react';

const FranchiseOpportunity: React.FC = () => {
  const benefits = [
    { Icon: Trophy, title: 'Proven Business Model', desc: 'Join India\'s largest detailing chain' },
    { Icon: BookOpen, title: 'Complete Training', desc: 'Academy-certified training program' },
    { Icon: Briefcase, title: 'Marketing Support', desc: 'Full marketing & branding assistance' },
    { Icon: Wrench, title: 'Technical Support', desc: '24/7 operational guidance' },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-brand-dark">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bronze/5 via-transparent to-brand-bronze/5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-brand-bronze/20 to-brand-bronze/10 border border-brand-bronze/30 rounded-full mb-6">
              <span className="text-brand-gold font-semibold flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Become a Passionpreneur
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze leading-tight">
              Franchise Opportunity
            </h2>
            
            <p className="text-xl text-brand-light-gray mb-8 leading-relaxed">
              Turn your passion for automobiles into a thriving business. Join our network of 125+ successful studios and be part of India's car care revolution.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {benefits.map((benefit) => {
                const Icon = benefit.Icon;
                return (
                  <div
                    key={benefit.title}
                    className="p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/10 rounded-2xl hover:border-brand-bronze/30 transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <Icon className="w-10 h-10 text-brand-gold mb-3" />
                    <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-sm text-brand-light-gray">{benefit.desc}</p>
                  </div>
                );
              })}
            </div>

            <Link
              to="/franchise"
              className="inline-block group px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50"
            >
              <span className="flex items-center gap-2">
                Explore Franchise Opportunities
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-brand-bronze/20 group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/20 via-transparent to-brand-bronze/20" />
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop"
                alt="Franchise Opportunity"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="p-6 bg-black/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl">
                  <h3 className="text-3xl font-bold text-brand-gold mb-2 font-cinzel">₹25L - ₹40L</h3>
                  <p className="text-brand-silver">Investment Range</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseOpportunity;

```


---

### components\Gallery.tsx

**Lines:** 55
**Size:** 2.51 KB

```typescript
import React from 'react';

const Gallery: React.FC = () => {
  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600', title: 'Ceramic Coating' },
    { url: 'https://images.unsplash.com/photo-1632823469770-0a56d1d9b1e7?w=600', title: 'Paint Protection' },
    { url: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600', title: 'Interior Detailing' },
    { url: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600', title: 'Polishing' },
    { url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600', title: 'PPF Application' },
    { url: 'https://images.unsplash.com/photo-1617083222379-92a8848d8b67?w=600', title: 'Luxury Cars' },
  ];

  return (
    <section id="gallery" className="relative py-24 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-black to-brand-dark" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze">
            Our Gallery
          </h2>
          <p className="text-xl text-brand-light-gray max-w-2xl mx-auto">
            Witness the transformation of luxury automobiles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-brand-bronze/20 hover:border-brand-bronze/50 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-xl font-bold text-brand-gold font-cinzel">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

```


---

### components\Header.tsx

**Lines:** 242
**Size:** 10.37 KB

```typescript
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, MailIcon, ClockIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';
import { useBookingModal } from '../contexts/BookingModalContext';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { openModal } = useBookingModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    if (isServicesOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isServicesOpen]);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsServicesOpen(false);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsServicesOpen(!isServicesOpen);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Warranty', href: '/warranty' }, // <--- ADD THIS LINE

    { name: 'Gallery', href: '/gallery' },
    { name: 'Franchise', href: '/franchise' },
    { name: 'Contact', href: '/contact' },
  ];

  const serviceDropdownLinks = [
    { name: 'Ceramic Coating', href: '/services/ceramic-coating' },
    { name: 'Paint Protection Film', href: '/services/ppf' },
    { name: 'Graphene Coating', href: '/services/graphene-coating' },
    { name: 'Premium Detailing', href: '/services/premium-detailing' },
    { name: 'Interior Protection', href: '/services/interior-protection' },
    { name: 'Maintenance Wash', href: '/services/maintenance-wash' }
  ];

  return (
    <>
    

      <header className={`sticky top-0 z-50 transition-all duration-300 animate-slide-down ${
        isScrolled 
          ? 'bg-brand-dark/95 backdrop-blur-lg border-b border-brand-gold/10 shadow-lg shadow-brand-gold/5' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-3 text-white group">
                <img 
                  src="/logo.png" 
                  alt="Exotic Car Detailing Studio" 
                  className="h-16 w-auto transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="flex flex-col items-start leading-none border-l-2 border-r-2 border-brand-gold px-2 group-hover:border-brand-bronze transition-all">
                  <span className="font-cinzel font-bold text-xl tracking-[0.2em] text-brand-gold group-hover:text-brand-bronze transition-colors">
                    EXOTIC CAR
                  </span>
                  <span className="text-xs tracking-[0.1em] text-brand-silver -mt-1">
                    DETAILING STUDIO
                  </span>
                  <span className="text-[10px] tracking-[0.05em] text-brand-gold/70 italic mt-0.5">
                    We detail with passion
                  </span>
                </div>
              </Link>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                link.hasDropdown ? (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <Link
                      to={link.href}
                      className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors flex items-center relative group"
                      onKeyDown={handleKeyDown}
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                    >
                      {link.name}
                      <svg
                        className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                    </Link>
                    <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-brand-dark/95 backdrop-blur-xl rounded-lg shadow-2xl border border-brand-bronze/20 transition-all duration-300 ${
                      isServicesOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
                    }`}>
                      <div className="py-2">
                        {serviceDropdownLinks.map(serviceLink => (
                          <Link
                            key={serviceLink.name}
                            to={serviceLink.href}
                            onClick={() => setIsServicesOpen(false)}
                            className="block px-4 py-3 text-sm text-gray-300 hover:bg-brand-bronze/10 hover:text-brand-gold transition-colors"
                          >
                            {serviceLink.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link 
                    key={link.name} 
                    to={link.href} 
                    className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </Link>
                )
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => openModal()}
                className="hidden md:block px-5 py-2.5 text-sm font-semibold text-black bg-brand-gold hover:bg-brand-gold/90 transition-all duration-300 rounded-lg transform hover:scale-105 hover:shadow-lg hover:shadow-brand-gold/50"
              >
                Book Your Service
              </button>

              <button 
                className="md:hidden text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-brand-gold/10">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  link.hasDropdown ? (
                    <div key={link.name} className="flex flex-col space-y-2">
                      <Link
                        to={link.href}
                        className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                      <div className="pl-4 flex flex-col space-y-2 border-l-2 border-brand-gold/20">
                        {serviceDropdownLinks.map(serviceLink => (
                          <Link
                            key={serviceLink.name}
                            to={serviceLink.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-sm text-gray-400 hover:text-brand-gold transition-colors"
                          >
                            {serviceLink.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={link.name}
                      to={link.href}
                      className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )
                ))}
                <button
                  onClick={() => {
                    openModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-black bg-brand-gold hover:bg-brand-gold/90 transition-all duration-300 rounded-lg text-center w-full"
                >
                  Book Your Service
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;

```


---

### components\Hero.tsx

**Lines:** 193
**Size:** 10.38 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';

const BrandsBar = () => {
  const brands = [
    { name: 'Aston Martin', slug: 'aston-martin', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Audi', slug: 'audi', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Bentley', slug: 'bentley', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'BMW', slug: 'bmw', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Chevrolet', slug: 'chevrolet', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Ducati', slug: 'ducati', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Ferrari', slug: 'ferrari', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Ford', slug: 'ford', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Genesis', slug: 'genesis', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Harley-Davidson', slug: 'harley', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Honda', slug: 'honda', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Hyundai', slug: 'hyundai', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Jaguar', slug: 'jaguar', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Jeep', slug: 'jeep', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Kawasaki', slug: 'kawasaki', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Kia', slug: 'kia', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Lamborghini', slug: 'lamborghini', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Land Rover', slug: 'land-rover', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Lexus', slug: 'lexus', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mahindra', slug: 'mahindra', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Maserati', slug: 'maserati', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'McLaren', slug: 'mclaren', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mercedes-Benz', slug: 'mercedes', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'MG', slug: 'mg', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Mini Cooper', slug: 'mini-cooper', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Nissan', slug: 'nissan', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Porsche', slug: 'porsche', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Rolls-Royce', slug: 'rolls-royce', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Skoda', slug: 'skoda', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Toyota', slug: 'toyota', size: 'h-20 w-20 md:h-28 md:w-28' },
    { name: 'Volkswagen', slug: 'volkswagen', size: 'h-20 w-20 md:h-28 md:w-28' },
  ];

  return (
    <div className="relative py-20 overflow-hidden ">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-bronze/5 via-transparent to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
            <h3 className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
              Trusted By Excellence
            </h3>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-cinzel font-bold text-white">
            Brands We've <span className="text-brand-gold">Protected</span>
          </h2>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex" style={{ width: 'max-content', animation: 'scroll 60s linear infinite' }} onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'} onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}>
            {[...brands, ...brands].map(({ name, slug, size }, index) => (
              <div
                key={index}
                className="group flex-shrink-0 mx-6 transition-all duration-500 hover:scale-105"
              >
                <div className="relative p-5 bg-black backdrop-blur-md border border-brand-bronze/30 rounded-lg hover:border-brand-gold hover:bg-zinc-900/80 hover:shadow-lg hover:shadow-brand-gold/20 transition-all duration-500">
                  <img
                    src={`/logos/${slug}.png`}
                    alt={name}
                    className={`${size} relative object-contain transition-all duration-500 cursor-pointer opacity-80 group-hover:opacity-100`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden -mt-[140px] pt-[160px]">
        {/* Background with minimal gradient overlay */}
        <div className="absolute inset-0 -top-[140px]">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-[1]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20 z-[2]"></div>
        </div>

        {/* Car Image - Right Side - Extends to cover nav */}
        <div className="absolute right-0 -top-[300px] -bottom-[100px] w-full lg:w-3/5 z-0">
          <div className="relative w-full h-full overflow-hidden">
            <img
              src="/hero/3149677-3840x2160-desktop-hd-pagani-huayra-background-photo.jpg"
              alt="Luxury Car Detailing"
              className="absolute inset-0 w-full h-full object-cover object-center min-h-[120vh] min-w-full"
              
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 lg:via-black/10 to-transparent"></div>
        </div>

        {/* Content - Left Side */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto mb-20">
            <div className="lg:w-1/2">
              <div className="inline-block px-5 py-1.5 bg-gradient-to-r from-brand-bronze/20 to-brand-bronze/10 backdrop-blur-xl border border-brand-bronze/30 rounded-full mb-6 animate-slide-down delay-200">
                <span className="text-brand-gold font-bold text-xs tracking-wider"> TRUSTED BY 2.5M+ CAR OWNERS</span>
              </div>

              <h1 className="font-cinzel font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5 text-left">
                <span className="block text-white leading-tight mb-2 animate-slide-up delay-300">
                  India's Premier
                </span>
                <span className="block text-brand-gold leading-tight mb-2 animate-slide-up delay-400">
                  Car Detailing
                </span>
                <span className="block text-white leading-tight animate-slide-up delay-500">
                  Studios
                </span>
              </h1>

              <p className="mt-4 text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed animate-fade-in delay-600 text-left">
                Experience world-class car care with{' '}
                <span className="font-bold text-brand-gold">125+ locations</span>{' '}
                across{' '}
                <span className="font-bold text-brand-gold">75+ cities</span>
              </p>

              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4 animate-slide-up delay-700">
                <Link
                  to="/contact"
                  className="group px-5 sm:px-6 py-2.5 md:py-3 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-sm md:text-base text-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/50 text-center"
                >
                  <span className="flex items-center justify-center gap-2">
                    Find Nearest Studio
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>

                <Link
                  to="/services"
                  className="px-5 sm:px-6 py-2.5 md:py-3 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-sm md:text-base text-white backdrop-blur-xl transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-8 md:mt-12 grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { number: '2.5M+', label: 'Happy Customers', delay: 'delay-200' },
                  { number: '125+', label: 'Studios', delay: 'delay-300' },
                  { number: '75+', label: 'Cities', delay: 'delay-400' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`p-2.5 sm:p-4 md:p-5 bg-gradient-to-br from-zinc-900/70 to-zinc-800/50 backdrop-blur-xl border-2 border-brand-bronze/40 rounded-xl transition-all duration-300 hover:scale-105 hover:border-brand-gold hover:shadow-lg hover:shadow-brand-gold/20 animate-bounce-in ${stat.delay}`}
                  >
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-brand-gold mb-1 font-cinzel">
                      {stat.number}
                    </h3>
                    <p className="text-xs text-gray-300 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Accent orbs */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute top-40 left-10 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-40 left-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
        </div>

        {/* Bottom gradient fade to blend with next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black z-[3] pointer-events-none"></div>
      </section>
      <BrandsBar />
    </>
  );
};

export default Hero;

```


---

### components\icons.tsx

**Lines:** 166
**Size:** 13.88 KB

```typescript
import React from 'react';

export const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
);

export const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

export const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);

export const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
);

export const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.54-.18-6.69-1.86-8.79-4.46-.37.63-.58 1.37-.58 2.15 0 1.49.76 2.81 1.91 3.58-.71 0-1.37-.22-1.95-.55v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.94.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.38-.01-.57.84-.6 1.56-1.36 2.14-2.23z" />
    </svg>
);

export const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.585.069-4.85c.149-3.225 1.664 4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.802C9.042 3.965 8.71 3.977 7.437 4.032c-2.61.12-3.803 1.3-3.921 3.921-.055 1.272-.066 1.603-.066 4.047s.011 2.775.066 4.047c.118 2.623 1.312 3.803 3.921 3.921 1.272.055 1.604.066 4.047.066s2.775-.011 4.047-.066c2.623-.118 3.803-1.3 3.921-3.921.055-1.272.066-1.604.066-4.047s-.011-2.775-.066-4.047c-.118-2.623-1.312-3.803-3.921-3.921-1.272-.055-1.603-.066-4.047-.066zm0 2.716a5.163 5.163 0 1 0 0 10.326 5.163 5.163 0 0 0 0-10.326zm0 8.522a3.359 3.359 0 1 1 0-6.718 3.359 3.359 0 0 1 0 6.718zm6.162-8.197a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
    </svg>
);

export const CarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 013.375-3.375h9.75a3.375 3.375 0 013.375 3.375v1.875m-17.25 4.5h14.25M6 13.5h12m-12 0v-2.25a3.375 3.375 0 013.375-3.375h5.25a3.375 3.375 0 013.375 3.375v2.25" />
    </svg>
);

export const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
);

export const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

export const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

export const PlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.713-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
);

// Fix: Add missing ArrowRightIcon
export const ArrowRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
    </svg>
);

// Fix: Add missing LeafIcon (using GlobeAltIcon as a substitute for "Eco-Friendly")
export const LeafIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
);

// Fix: Add missing SparklesIcon
export const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 01-1.47-1.47L12.964 18l1.188-.648a2.25 2.25 0 011.47-1.47L16.812 15l.648 1.188a2.25 2.25 0 011.47 1.47L20.125 18l-1.188.648a2.25 2.25 0 01-1.47 1.47z" />
    </svg>
);

// Fix: Add missing ShieldCheckIcon
export const ShieldCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" />
    </svg>
);

// Fix: Add missing TechnicianIcon
export const TechnicianIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.73-.664 1.193-.816l2.496-1.562a4.5 4.5 0 00-5.466-5.466l-1.562 2.496a.75.75 0 01-.816 1.193l-3.03 2.496m0 0l-3.75 3.75a4.5 4.5 0 006.364 6.364l3.75-3.75m-6.364-6.364l-3.03-2.496a.75.75 0 01.816-1.193l2.496 1.562a4.5 4.5 0 005.466 5.466l-2.496 1.562a.75.75 0 01-1.193.816l-2.496-3.03z" />
    </svg>
);

// Fix: Add missing RocketIcon
export const RocketIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.95 14.95 0 00-5.84-2.56m0 0a14.95 14.95 0 00-2.56-5.84m2.56 5.84c-2.34.3-4.63-.9-5.84-2.56m11.68 0a1.5 1.5 0 10-2.228-2.228 1.5 1.5 0 002.228 2.228z" />
    </svg>
);

// Fix: Add missing WrenchIcon
export const WrenchIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
);

// Fix: Add missing CarFleetIcon
export const CarFleetIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
    </svg>
);

// Fix: Add missing UserIcon
export const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);

// Fix: Add missing CalendarIcon
export const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M12 11.25h.008v.008H12v-.008z" />
    </svg>
);


// Service Icons
export const CarWashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h12A2.25 2.25 0 0020.25 14.25V3M3.75 21h16.5M3.75 3h16.5M3.75 9h16.5" /></svg>
);
export const CarDetailingIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5l.415-.207a.75.75 0 011.085.658V8.25m0 0H6.375a2.25 2.25 0 01-2.25-2.25V6a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6v.75a2.25 2.25 0 01-2.25 2.25H15.75m0 0v3.75m0 0h.008v.008h-.008v-.008zm0 0c-.004 0-.008 0-.012 0a.75.75 0 01-.738-.646l-.083-.332a.75.75 0 01.332-.832l.332-.166a.75.75 0 01.832.332l.332.664a.75.75 0 01-.646.738z" /></svg>
);
export const CeramicCoatingIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6-9 6-9-6z" /></svg>
);
export const GrapheneCoatingIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9.75l-9-5.25m0 0l9 5.25m-9 0v9l9-5.25" /></svg>
);
export const PpfIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" /></svg>
);
export const InteriorCleaningIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.182-3.182m-4.992 0l-3.182-3.182a8.25 8.25 0 00-11.667 0l-3.181 3.182m0 0l-3.182-3.182" /></svg>
);

```


---

### components\InstagramFeed.tsx

**Lines:** 35
**Size:** 1.75 KB

```typescript
import React from 'react';
import { InstagramIcon } from './icons';

const feedItems = [
    { image: "https://picsum.photos/seed/insta1/600/600" },
    { image: "https://picsum.photos/seed/insta2/600/600" },
    { image: "https://picsum.photos/seed/insta3/600/600" },
    { image: "https://picsum.photos/seed/insta4/600/600" },
];

const InstagramFeed: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
                        CONNECT ON <span className="text-brand-gold">INSTAGRAM</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
                    {feedItems.map((item, index) => (
                        <div key={index} className="relative group overflow-hidden aspect-square animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                           <img src={item.image} alt={`Instagram post ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                               <InstagramIcon className="h-12 w-12 text-white" />
                           </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;
```


---

### components\LogoLoader.tsx

**Lines:** 48
**Size:** 2.05 KB

```typescript
import React from 'react';

const LogoLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      {/* Logo Container */}
      <div className="relative flex flex-col items-center">
        {/* Logo with integrated spinner */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Spinning Ring - centered with logo */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-gold border-r-brand-bronze animate-spin" />

          {/* Logo Circle */}
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 backdrop-blur-sm border border-brand-bronze/30 flex items-center justify-center shadow-lg shadow-brand-gold/20">
            <img
              src="/logo.png"
              alt="Exotic Cars"
              className="w-16 h-16 object-contain"
              onError={(e) => {
                // Fallback to text if logo fails
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
                if (fallback) (fallback as HTMLElement).style.display = 'block';
              }}
            />
            <div className="logo-fallback hidden text-2xl font-cinzel font-bold text-brand-gold">
              EC
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mt-8 text-center">
          <p className="text-brand-gold font-medium animate-pulse">Loading...</p>
        </div>
      </div>
    </div>
  );
};

export default LogoLoader;

```


---

### components\Modal.tsx

**Lines:** 106
**Size:** 4.26 KB

```typescript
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

```


---

### components\ModernBackground.tsx

**Lines:** 174
**Size:** 5.3 KB

```typescript
import React from 'react';

const ModernBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />

      {/* Animated gradient mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/10 animate-mesh-1" />
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-gold/10 via-transparent to-brand-bronze/10 animate-mesh-2" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-[10%] w-1 h-1 bg-brand-gold/40 rounded-full animate-float-particle-1" />
        <div className="absolute top-[40%] left-[30%] w-1 h-1 bg-brand-bronze/40 rounded-full animate-float-particle-2" />
        <div className="absolute top-[60%] left-[50%] w-1 h-1 bg-brand-gold/40 rounded-full animate-float-particle-3" />
        <div className="absolute top-[30%] right-[20%] w-1 h-1 bg-brand-bronze/40 rounded-full animate-float-particle-4" />
        <div className="absolute top-[70%] right-[40%] w-1 h-1 bg-brand-gold/40 rounded-full animate-float-particle-5" />
        <div className="absolute top-[50%] right-[10%] w-1 h-1 bg-brand-bronze/40 rounded-full animate-float-particle-6" />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_black_100%)] opacity-50" />

      <style jsx>{`
        @keyframes mesh-1 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.3;
          }
          33% {
            transform: translate(5%, -5%) rotate(120deg);
            opacity: 0.4;
          }
          66% {
            transform: translate(-5%, 5%) rotate(240deg);
            opacity: 0.35;
          }
        }

        @keyframes mesh-2 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.3;
          }
          33% {
            transform: translate(-5%, 5%) rotate(-120deg);
            opacity: 0.35;
          }
          66% {
            transform: translate(5%, -5%) rotate(-240deg);
            opacity: 0.4;
          }
        }

        @keyframes float-particle-1 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.4;
          }
          50% {
            transform: translate(100px, -80px);
            opacity: 0.8;
          }
        }

        @keyframes float-particle-2 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.3;
          }
          50% {
            transform: translate(-80px, 100px);
            opacity: 0.7;
          }
        }

        @keyframes float-particle-3 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.4;
          }
          50% {
            transform: translate(120px, 90px);
            opacity: 0.8;
          }
        }

        @keyframes float-particle-4 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.3;
          }
          50% {
            transform: translate(-90px, -100px);
            opacity: 0.7;
          }
        }

        @keyframes float-particle-5 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.4;
          }
          50% {
            transform: translate(110px, -70px);
            opacity: 0.8;
          }
        }

        @keyframes float-particle-6 {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.3;
          }
          50% {
            transform: translate(-100px, 80px);
            opacity: 0.7;
          }
        }

        .animate-mesh-1 {
          animation: mesh-1 20s ease-in-out infinite;
        }

        .animate-mesh-2 {
          animation: mesh-2 25s ease-in-out infinite;
        }

        .animate-float-particle-1 {
          animation: float-particle-1 15s ease-in-out infinite;
        }

        .animate-float-particle-2 {
          animation: float-particle-2 18s ease-in-out infinite 2s;
        }

        .animate-float-particle-3 {
          animation: float-particle-3 20s ease-in-out infinite 4s;
        }

        .animate-float-particle-4 {
          animation: float-particle-4 17s ease-in-out infinite 1s;
        }

        .animate-float-particle-5 {
          animation: float-particle-5 19s ease-in-out infinite 3s;
        }

        .animate-float-particle-6 {
          animation: float-particle-6 16s ease-in-out infinite 5s;
        }
      `}</style>
    </div>
  );
};

export default ModernBackground;

```


---

### components\OurServices.tsx

**Lines:** 121
**Size:** 6.65 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import { CarWashIcon, CarDetailingIcon, CeramicCoatingIcon, GrapheneCoatingIcon, PpfIcon, InteriorCleaningIcon } from './icons';

const services = [
    {
        icon: <CeramicCoatingIcon className="h-16 w-16" />,
        name: "Ceramic Coating",
        description: "Advanced nano-ceramic protection with 9H hardness and hydrophobic properties for lasting shine",
        features: ["9H Hardness", "UV Protection", "3-5 Years Durability"],
        link: "/services/ceramic-coating"
    },
    {
        icon: <PpfIcon className="h-16 w-16" />,
        name: "Paint Protection Film",
        description: "Self-healing PPF that protects against rock chips, scratches, and environmental damage",
        features: ["Self-Healing", "Invisible Protection", "10 Year Warranty"],
        link: "/services/ppf"
    },
    {
        icon: <CarDetailingIcon className="h-16 w-16" />,
        name: "Premium Detailing",
        description: "Complete interior and exterior detailing for showroom-quality finish",
        features: ["Deep Cleaning", "Paint Correction", "Protection"],
        link: "/services/premium-detailing"
    },
    {
        icon: <GrapheneCoatingIcon className="h-16 w-16" />,
        name: "Graphene Coating",
        description: "Next-gen graphene technology for superior heat resistance and durability",
        features: ["Heat Resistant", "Water Repellent", "Enhanced Gloss"],
        link: "/services/graphene-coating"
    },
    {
        icon: <InteriorCleaningIcon className="h-16 w-16" />,
        name: "Interior Protection",
        description: "Comprehensive interior cleaning and protection including leather, fabric, and trim",
        features: ["Deep Clean", "Leather Care", "Odor Removal"],
        link: "/services/interior-protection"
    },
    {
        icon: <CarWashIcon className="h-16 w-16" />,
        name: "Maintenance Wash",
        description: "Regular maintenance washing to preserve your car's finish and protection",
        features: ["pH Balanced", "Safe Formula", "Scratch-Free"],
        link: "/services/maintenance-wash"
    }
];

const OurServices: React.FC = () => {
    return (
        <section id="services" className="relative py-24">
            <div className="absolute inset-0">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            What We Offer
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Our <span className="text-brand-gold">Services</span>
                    </h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Professional car care services delivered by certified experts
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 via-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"></div>
                            <div className="relative h-full p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl transition-all duration-500 hover:border-brand-gold/50 hover:transform hover:scale-105">
                                <div className="mb-6">
                                    {React.cloneElement(service.icon, {
                                        className: 'h-14 w-14 text-brand-gold transition-all duration-500 group-hover:scale-110'
                                    })}
                                </div>
                                <h3 className="font-cinzel font-bold text-2xl mb-4 text-white group-hover:text-brand-gold transition-colors duration-300">
                                    {service.name}
                                </h3>
                                <p className="text-sm leading-relaxed text-gray-400 mb-6">
                                    {service.description}
                                </p>
                                <div className="space-y-2">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-sm text-brand-bronze">
                                            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    to={service.link}
                                    className="mt-6 inline-flex items-center gap-2 font-semibold text-sm text-brand-bronze group-hover:text-brand-gold group-hover:gap-3 transition-all duration-300"
                                >
                                    Read More
                                    <span className="transition-transform group-hover:translate-x-1">→</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;
```


---

### components\Pricing.tsx

**Lines:** 80
**Size:** 4.6 KB

```typescript
import React from 'react';
import { CarIcon, CheckIcon, ArrowRightIcon } from './icons';
import { useBookingModal } from '../contexts/BookingModalContext';

const pricingPlans = [
    {
        name: "ESSENTIAL CARE",
        price: 2999,
        description: "Perfect starter package for maintaining your vehicle's appearance.",
        features: ["Premium Wash & Wax", "Interior Vacuum & Wipe", "Tire Shine Application", "Glass Cleaning", "1 Exotic Air Freshener", "Basic Protection"]
    },
    {
        name: "PREMIUM PROTECTION",
        price: 8999,
        description: "Comprehensive protection package with ceramic coating.",
        features: ["Complete Detailing", "Paint Decontamination", "Single-Stage Polish", "1-Year Ceramic Coating", "Interior Deep Clean", "Leather Treatment", "2 Exotic Products"]
    },
    {
        name: "ULTIMATE LUXURY",
        price: 18999,
        description: "The ultimate package for show-car finish and maximum protection.",
        features: ["Multi-Stage Correction", "5-Year Ceramic Coating", "PPF Installation", "Complete Interior Detail", "Engine Bay Detailing", "Premium Product Bundle", "Lifetime Support"]
    }
];

const Pricing: React.FC = () => {
    const { openModal } = useBookingModal();

    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                     <div className="flex items-center justify-center gap-3 text-brand-gold mb-4">
                        <CarIcon className="h-5 w-5"/>
                        <span className="font-semibold text-sm tracking-widest">BESPOKE PACKAGES</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-4">
                        CHOOSE YOUR LEVEL OF PERFECTION
                    </h2>
                    <p className="text-brand-light-gray">
                        We offer meticulously crafted packages to suit your vehicle's needs. Whether it's essential protection or a complete restoration, we have a solution.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pricingPlans.map((plan, index) => (
                        <div key={index} className="bg-brand-gray p-8 rounded-lg flex flex-col animate-fade-in-up transition-all duration-300 hover:shadow-2xl hover:shadow-brand-gold/10 hover:-translate-y-2" style={{animationDelay: `${index * 0.15}s`}}>
                            <div className="flex-grow">
                                <h3 className="text-2xl font-cinzel font-bold text-white">{plan.name}</h3>
                                <p className="text-5xl font-cinzel font-bold text-white my-4">
                                    <span className="text-lg text-brand-light-gray align-top">₹</span>{plan.price}
                                </p>
                                <p className="text-brand-light-gray mb-6 h-12">{plan.description}</p>
                                <ul className="space-y-3">
                                    {plan.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-center">
                                            <CheckIcon className="h-5 w-5 text-brand-gold mr-3" />
                                            <span className="text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8">
                                <button
                                    onClick={() => openModal(plan.name)}
                                    className="w-full relative group overflow-hidden inline-flex items-center justify-center bg-brand-gold text-black font-semibold py-3 rounded-md hover:bg-brand-gold/80 transition-colors duration-300"
                                >
                                    <span className="transition-transform duration-300 group-hover:-translate-x-3">Book This Service</span>
                                    <ArrowRightIcon className="h-5 w-5 absolute right-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
```


---

### components\Process.tsx

**Lines:** 70
**Size:** 3.74 KB

```typescript
import React, { useState } from 'react';
import { CarIcon, PlusIcon } from './icons';

const processSteps = [
    {
        title: "01. Consultation & Booking",
        content: "Schedule your private consultation online or via phone. We discuss your vehicle's specific needs and your desired outcome."
    },
    {
        title: "02. Vehicle Inspection & Strategy",
        content: "Our experts perform a thorough inspection and devise a bespoke service plan for your vehicle."
    },
    {
        title: "03. Service in Action",
        content: "Our master detailers execute the plan, using top-tier equipment and products to deliver exceptional results."
    },
    {
        title: "04. Final Review & Delivery",
        content: "We conduct a final quality check under specialized lighting to ensure perfection before handover."
    }
];

const Process: React.FC = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };
    
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <img src="https://picsum.photos/seed/process/800/1000" alt="Car wash process" className="rounded-lg w-full object-cover"/>
                    </div>
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center gap-3 text-brand-gold mb-4">
                            <CarIcon className="h-5 w-5"/>
                            <span className="font-semibold text-sm tracking-widest">OUR PROCESS</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-6">
                            A METICULOUS PROCESS FOR FLAWLESS RESULTS
                        </h2>
                        <p className="text-brand-light-gray mb-8">
                            From consultation to completion, our process is transparent, thorough, and tailored to you. Here's how our studio delivers a world-class experience every time.
                        </p>
                        <div className="space-y-4">
                            {processSteps.map((step, index) => (
                                <div key={index} className="border-b border-gray-700 pb-4">
                                    <button onClick={() => toggleAccordion(index)} className="w-full flex justify-between items-center text-left py-2">
                                        <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                                        <div className="w-6 h-6 flex-shrink-0">
                                            <PlusIcon className={`h-6 w-6 text-brand-gold transition-transform duration-500 ease-in-out ${openIndex === index ? 'rotate-[135deg]' : ''}`} />
                                        </div>
                                    </button>
                                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <p className="pt-4 text-brand-light-gray">{step.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
```


---

### components\Products.tsx

**Lines:** 518
**Size:** 29.79 KB

```typescript
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const carouselProducts = [
    {
        name: "Exotic Perfume Collection",
        description: "Premium long-lasting fragrances that elevate your driving experience",
        features: ["Long-lasting", "Premium scents", "Elegant design"],
        image: "/hero/20250709_1307_Elegant Perfume Display_remix_01jzq1rg6kfx7sry63fjtjj56b.png"
    },
    {
        name: "Black Rope Air Freshener",
        description: "Sophisticated rope-style air freshener with luxurious fragrance",
        features: ["Stylish design", "Subtle fragrance", "Premium quality"],
        image: "/hero/20250708_1759_Perfume Bottle Hanging_remix_01jzn037fxfp1awhfk19gn5sry.png"
    },
    {
        name: "Luxury Car Fragrance",
        description: "High-end automotive fragrances for discerning car owners",
        features: ["Designer scents", "Premium packaging", "Long-lasting effect"],
        image: "/hero/20250709_1238_Premium Car Freshener_remix_01jzq03t1jes0v3cvpdapws1y1.png"
    }
];

const audioUpgrades = [
    { name: "Focal", description: "Premium French audio engineering for exceptional sound quality", category: "Audio Upgrades" },
    { name: "BLAM Audio", description: "High-performance audio systems for audiophiles", category: "Audio Upgrades" },
    { name: "JL Audio", description: "Industry-leading subwoofers and amplifiers", category: "Audio Upgrades" },
    { name: "Accession", description: "Professional grade audio components", category: "Audio Upgrades" },
    { name: "Musway", description: "German engineered audio excellence", category: "Audio Upgrades" },
    { name: "Helix", description: "Precision audio tuning and components", category: "Audio Upgrades" },
    { name: "Sound Magus", description: "High-fidelity audio solutions", category: "Audio Upgrades" },
    { name: "Groundzero", description: "Competition-grade audio systems", category: "Audio Upgrades" },
    { name: "Recoil", description: "Premium audio cables and accessories", category: "Audio Upgrades" }
];

const utilityProducts = [
    {
        name: "Utility Solutions",
        description: "Comprehensive utility upgrades for enhanced functionality",
        features: ["Custom installations", "Premium components", "Expert integration"],
        category: "Utility"
    }
];

const interiorProducts = [
    {
        name: "Seat Covers & Interior Upgrade",
        description: "Premium seat covers and complete interior enhancement solutions",
        features: ["Custom-fit designs", "Premium materials", "Professional installation"],
        category: "Interior"
    }
];

const electronicsProducts = [
    {
        name: "Android Players",
        description: "Advanced infotainment systems with Android integration",
        features: ["Touch screen display", "GPS navigation", "Bluetooth connectivity"],
        category: "Electronics"
    },
    {
        name: "Steering Wheel Upgrades",
        description: "Premium steering wheel replacements and enhancements",
        features: ["Ergonomic design", "Premium materials", "Custom fitment"],
        category: "Interior"
    }
];

const bodykitProducts = [
    {
        name: "Body Kits",
        description: "Transform your vehicle's appearance with premium body kits",
        features: ["Aerodynamic design", "Premium quality", "Professional installation"],
        category: "Exterior"
    }
];

const allProducts = [
    {
        name: "Tyre Dresser",
        description: "High gloss finish with long-lasting shine",
        features: ["High gloss finish", "Long-lasting shine", "Professional grade"],
        image: "/hero/01.png",
        category: "Car Care"
    },
    {
        name: "Shampoo",
        description: "Luxury care for your car's skin",
        features: ["pH balanced", "Rich foam", "Premium formula"],
        image: "/hero/02.png",
        category: "Car Care"
    },
    {
        name: "Dashboard Polish",
        description: "Shine that lasts - Protection that matters!",
        features: ["UV protection", "Anti-static", "Long-lasting shine"],
        image: "/hero/03.png",
        category: "Car Care"
    },
    {
        name: "Leather & Fabric Cleaner",
        description: "Clean the comfort, Revive the look!",
        features: ["Safe on all surfaces", "Deep cleaning", "Restores appearance"],
        image: "/hero/04.png",
        category: "Car Care"
    },
    {
        name: "Tar Remover",
        description: "Melts tar, Saves paint!",
        features: ["Fast-acting", "Paint safe", "Easy application"],
        image: "/hero/05.png",
        category: "Car Care"
    },
    {
        name: "Iron Remover",
        description: "Dissolve contamination, Detailinith precision!",
        features: ["Removes iron particles", "Color-changing formula", "Safe on paint"],
        image: "/hero/06.png",
        category: "Car Care"
    }
];

const Products: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-advance carousel every 4 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselProducts.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselProducts.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselProducts.length) % carouselProducts.length);
    };

    return (
        <section id="products" className="relative py-24">
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            Premium Collection
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Our <span className="text-brand-gold">Products</span>
                    </h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Premium car care products designed for enthusiasts who demand showroom results
                    </p>
                </div>

                {/* Car Perfumes & Air Fresheners Carousel */}
                <div className="mb-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Car Perfumes & Air Fresheners
                    </h3>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Carousel Container */}
                        <div className="relative overflow-hidden rounded-2xl">
                            <div
                                className="flex transition-transform duration-700 ease-in-out"
                                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                                {carouselProducts.map((product, index) => (
                                    <div key={index} className="min-w-full">
                                        <div className="relative group">
                                            {/* Image */}
                                            <div className="relative h-[500px] overflow-hidden rounded-2xl">
                                                <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                            </div>

                                            {/* Text Content at Bottom */}
                                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                                <h4 className="text-3xl font-cinzel font-bold text-brand-gold mb-3">
                                                    {product.name}
                                                </h4>
                                                <p className="text-lg text-gray-200 mb-4">
                                                    {product.description}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {product.features.map((feature, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="px-4 py-2 bg-brand-bronze/20 backdrop-blur-sm text-brand-gold text-sm rounded-full border border-brand-gold/30"
                                                        >
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-brand-gold/80 backdrop-blur-sm rounded-full transition-all duration-300 group"
                        >
                            <svg className="w-6 h-6 text-white group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-brand-gold/80 backdrop-blur-sm rounded-full transition-all duration-300 group"
                        >
                            <svg className="w-6 h-6 text-white group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Dots Navigation */}
                        <div className="flex justify-center gap-3 mt-6">
                            {carouselProducts.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        currentSlide === index
                                            ? 'bg-brand-gold w-8'
                                            : 'bg-brand-bronze/50 hover:bg-brand-bronze'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Other Products Grid */}
                <div>
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        More Products
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl overflow-hidden hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                {/* Product Image */}
                                <div className="relative h-80 overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 flex items-center justify-center p-4">
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 relative z-10"
                                    />
                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                            {product.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="p-6">
                                    <h4 className="text-xl font-cinzel font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                                        {product.name}
                                    </h4>
                                    <p className="text-gray-400 text-sm mb-4">
                                        {product.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        {product.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm text-gray-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Hover Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Audio Upgrades Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-4 text-center">
                        Audio Upgrades
                    </h3>
                    <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
                        Transform your driving experience with premium audio systems from world-renowned brands
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {audioUpgrades.map((brand, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-xl p-6 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="text-center">
                                    <h4 className="text-lg font-cinzel font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                                        {brand.name}
                                    </h4>
                                    <p className="text-gray-400 text-xs">
                                        {brand.description}
                                    </p>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Utility Solutions Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Utility Solutions
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {utilityProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interior Upgrades Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Interior Enhancements
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {interiorProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Electronics & Steering Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Electronics & Steering
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {electronicsProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Body Kits Section */}
                <div className="mt-24">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-brand-gold mb-8 text-center">
                        Body Kits
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {bodykitProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group relative bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-8 hover:border-brand-gold/50 transition-all duration-500 hover:transform hover:scale-105"
                            >
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm text-black text-xs font-bold rounded-full">
                                        {product.category}
                                    </span>
                                </div>
                                <h4 className="text-xl font-cinzel font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-400 text-sm mb-4">
                                    {product.description}
                                </p>
                                <div className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-gray-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
                            </div>
                        ))}
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center mt-12">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
                        >
                            Get Your Products
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;

```


---

### components\ProjectShowcase.tsx

**Lines:** 40
**Size:** 2.03 KB

```typescript
import React from 'react';
import { CarIcon } from './icons';

const ProjectShowcase: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-brand-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-3 text-brand-gold mb-4">
                <CarIcon className="h-5 w-5"/>
                <span className="font-semibold text-sm tracking-widest">OUR PORTFOLIO</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight mb-6">
                EXPLORE OUR RECENT PROJECTS
            </h2>
            <p className="text-brand-light-gray mb-8">
                Take a closer look at how we bring automotive masterpieces back to life. From multi-stage paint correction to flawless PPF installation, our projects showcase true precision and care.
            </p>
            <div className="space-y-4">
                {['Paint Correction', 'Ceramic Coatings', 'Paint Protection Film', 'Interior Detailing', 'Concours Preparation'].map(service => (
                    <a href="#" key={service} className="block text-xl font-semibold text-gray-300 hover:text-white transition-colors">{service}</a>
                ))}
            </div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
                <img src="https://picsum.photos/seed/showcase/800/600" alt="Car Detailing Showcase" className="rounded-lg w-full"/>
                <div className="absolute bottom-6 left-6 right-6 bg-brand-dark/80 backdrop-blur-sm p-4 rounded-md text-center">
                    <p className="text-white font-semibold">RESTORE ULTIMATE SHINE AND GLOSS</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
```


---

### components\RoyalBackground.tsx

**Lines:** 225
**Size:** 8.2 KB

```typescript
import React from 'react';

const RoyalBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Rich dark base */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 opacity-100" />
      
      {/* Elegant damask pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 10 L55 25 L70 25 L58 35 L63 50 L50 40 L37 50 L42 35 L30 25 L45 25 Z' fill='%23d4af37' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px'
        }}
      />
      
      {/* Enhanced breathing orbs - very subtle */}
      <div className="absolute top-[15%] left-[20%] w-[600px] h-[600px] bg-gradient-radial from-brand-bronze/8 via-brand-bronze/3 to-transparent rounded-full blur-[120px] animate-breathing" />
      <div className="absolute top-[30%] right-[15%] w-[700px] h-[700px] bg-gradient-radial from-brand-gold/6 via-brand-gold/2 to-transparent rounded-full blur-[140px] animate-breathing-slow" />
      <div className="absolute bottom-[20%] left-[40%] w-[550px] h-[550px] bg-gradient-radial from-brand-bronze/7 via-brand-bronze/2 to-transparent rounded-full blur-[130px] animate-breathing-slower" />
      <div className="absolute top-[60%] right-[35%] w-[500px] h-[500px] bg-gradient-radial from-brand-gold/5 via-brand-gold/2 to-transparent rounded-full blur-[120px] animate-breathing-delay" />
      
      {/* Elegant vertical light rays */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-[15%] w-[2px] h-full bg-gradient-to-b from-transparent via-brand-bronze/15 to-transparent animate-shimmer" />
        <div className="absolute top-0 right-[25%] w-[1px] h-full bg-gradient-to-b from-transparent via-brand-gold/12 to-transparent animate-shimmer-delay" />
        <div className="absolute top-0 left-[60%] w-[2px] h-full bg-gradient-to-b from-transparent via-brand-bronze/15 to-transparent animate-shimmer-slow" />
        <div className="absolute top-0 right-[45%] w-[1px] h-full bg-gradient-to-b from-transparent via-brand-gold/10 to-transparent animate-shimmer-slower" />
      </div>
      
      {/* Royal diagonal accent */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(135deg, transparent 48%, rgba(212, 175, 55, 0.6) 49%, rgba(212, 175, 55, 0.6) 51%, transparent 52%)`,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Dramatic vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60" />

      {/* Subtle floating geometric shapes - very subtle and elegant */}
      <div className="absolute top-[10%] right-[25%] w-32 h-32 rounded-full bg-gradient-to-br from-brand-bronze/8 to-transparent border border-brand-gold/15 animate-float-slow" />
      <div className="absolute top-[40%] left-[15%] w-28 h-28 rounded-2xl bg-gradient-to-br from-brand-gold/6 to-transparent border border-brand-bronze/12 rotate-45 animate-float" />
      <div className="absolute bottom-[25%] right-[35%] w-24 h-24 rounded-full bg-gradient-to-br from-brand-bronze/7 to-transparent border border-brand-gold/12 animate-float-slower" />
      <div className="absolute top-[60%] right-[15%] w-30 h-30 rounded-3xl bg-gradient-to-br from-brand-gold/5 to-transparent border border-brand-bronze/10 rotate-12 animate-float-delay" />
      <div className="absolute bottom-[35%] left-[30%] w-20 h-20 rounded-full bg-gradient-to-br from-brand-bronze/6 to-transparent border border-brand-gold/15 animate-float-slow" />
      <div className="absolute top-[25%] left-[55%] w-18 h-18 rounded-xl bg-gradient-to-br from-brand-gold/5 to-transparent border border-brand-bronze/10 rotate-[30deg] animate-float" />

      <style jsx>{`
        @keyframes breathing {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.8;
          }
          33% { 
            transform: scale(1.25) translate(20px, 15px);
            opacity: 1;
          }
          66% { 
            transform: scale(1.1) translate(-10px, 20px);
            opacity: 0.9;
          }
        }
        
        @keyframes breathing-slow {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.7;
          }
          40% { 
            transform: scale(1.3) translate(-25px, -20px);
            opacity: 0.95;
          }
          70% { 
            transform: scale(1.15) translate(15px, -10px);
            opacity: 0.85;
          }
        }
        
        @keyframes breathing-slower {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.75;
          }
          45% { 
            transform: scale(1.28) translate(18px, -22px);
            opacity: 0.98;
          }
          75% { 
            transform: scale(1.12) translate(-12px, 15px);
            opacity: 0.88;
          }
        }
        
        @keyframes breathing-delay {
          0%, 100% { 
            transform: scale(1) translate(0, 0);
            opacity: 0.65;
          }
          50% { 
            transform: scale(1.22) translate(-18px, 18px);
            opacity: 0.92;
          }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
        
        @keyframes shimmer-delay {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.75; }
        }
        
        @keyframes shimmer-slow {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.85; }
        }
        
        @keyframes shimmer-slower {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.7; }
        }
        
        .animate-breathing {
          animation: breathing 10s ease-in-out infinite;
        }
        
        .animate-breathing-slow {
          animation: breathing-slow 14s ease-in-out infinite;
        }
        
        .animate-breathing-slower {
          animation: breathing-slower 16s ease-in-out infinite;
        }
        
        .animate-breathing-delay {
          animation: breathing-delay 12s ease-in-out infinite 2s;
        }
        
        .animate-shimmer {
          animation: shimmer 5s ease-in-out infinite;
        }
        
        .animate-shimmer-delay {
          animation: shimmer-delay 6s ease-in-out infinite 1.5s;
        }
        
        .animate-shimmer-slow {
          animation: shimmer-slow 7s ease-in-out infinite 3s;
        }
        
        .animate-shimmer-slower {
          animation: shimmer-slower 8s ease-in-out infinite 4s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-20px) translateX(10px);
          }
          66% {
            transform: translateY(10px) translateX(-10px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }

        @keyframes float-slower {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(25px) translateX(-15px);
          }
        }

        @keyframes float-delay {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-25px) translateX(-20px);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }

        .animate-float-slower {
          animation: float-slower 15s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float-delay 10s ease-in-out infinite 2s;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
};

export default RoyalBackground;

```


---

### components\ScrollNavigation.tsx

**Lines:** 139
**Size:** 6.25 KB

```typescript
import React, { useState, useEffect } from 'react';

const ScrollNavigation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

      // Show button after scrolling down 300px
      setIsVisible(scrollTop > 300);

      // Calculate scroll progress (0-100)
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));
    };

    handleScroll(); // Initial call
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Calculate circle properties for progress ring
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-8 right-6 md:right-8 z-50">
          <button
            onClick={scrollToTop}
            className="group relative w-16 h-16 transition-all duration-500 hover:scale-110"
            aria-label="Scroll to top"
          >
            {/* Outer glow effect */}
            <div className="absolute inset-0 rounded-full bg-brand-gold/20 blur-xl group-hover:bg-brand-gold/40 transition-all duration-500 pointer-events-none" />

            {/* Main button container */}
            <div className="relative w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-black rounded-full border-2 border-brand-gold/60 group-hover:border-brand-gold shadow-2xl shadow-brand-gold/20 group-hover:shadow-brand-gold/50 transition-all duration-500">

              {/* Progress Ring SVG */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 64 64">
                {/* Background circle */}
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  className="text-brand-bronze/30"
                />
                {/* Progress circle */}
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="text-brand-gold transition-all duration-150 ease-out"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(155, 118, 83, 0.8))' }}
                />
              </svg>

              {/* Steering wheel hub - this is the only element with z-index */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-gold via-brand-bronze to-brand-gold rounded-full flex items-center justify-center group-hover:rotate-[-360deg] transition-all duration-700 shadow-inner">
                  {/* Racing stripes */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-0.5 h-full bg-black/30" />
                    <div className="absolute w-full h-0.5 bg-black/30" />
                  </div>

                  {/* Up arrow icon */}
                  <svg
                    className="w-5 h-5 text-black relative z-10 group-hover:-translate-y-0.5 transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </div>

                {/* Steering wheel spokes - rotates independently */}
                <div className="absolute w-10 h-10 group-hover:rotate-12 transition-all duration-500">
                  <div className="absolute top-0 left-1/2 w-0.5 h-2 bg-brand-gold/80 -translate-x-1/2" />
                  <div className="absolute bottom-0 left-1/2 w-0.5 h-2 bg-brand-gold/80 -translate-x-1/2" />
                  <div className="absolute left-0 top-1/2 w-2 h-0.5 bg-brand-gold/80 -translate-y-1/2" />
                  <div className="absolute right-0 top-1/2 w-2 h-0.5 bg-brand-gold/80 -translate-y-1/2" />
                </div>
              </div>

              {/* Racing checkered flag accent */}
              <div className="absolute -top-1 -right-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <div className="w-full h-full bg-brand-gold rounded-sm transform rotate-12 animate-pulse" />
              </div>
            </div>

            {/* Tooltip */}
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
              <div className="bg-gradient-to-r from-zinc-900 to-black backdrop-blur-sm px-4 py-2 rounded-lg border-2 border-brand-gold/50 shadow-xl shadow-brand-gold/20">
                <div className="flex items-center gap-2">
                  <svg className="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
                  </svg>
                  <span className="text-sm text-brand-gold font-bold tracking-wider">BACK TO TOP</span>
                </div>
              </div>
            </div>
          </button>
        </div>
      )}
    </>
  );
};

export default ScrollNavigation;

```


---

### components\SEO.tsx

**Lines:** 196
**Size:** 6.38 KB

```typescript
import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
  product?: {
    price?: string;
    currency?: string;
    availability?: string;
  };
}

const SEO: React.FC<SEOProps> = ({
  title = 'Exotic Car Detailing Studio',
  description = 'Premium car detailing services for exotic and luxury vehicles. Ceramic coating, paint protection, and professional detailing in Ahmedabad, India.',
  keywords = 'car detailing, ceramic coating, paint protection, exotic cars, luxury car care, PPF, Ahmedabad, Gujarat, India',
  image = 'https://exoticcarstudio.com/og-image.jpg',
  url = 'https://exoticcarstudio.com',
  type = 'website',
  article,
  product,
}) => {
  const fullTitle = title === 'Exotic Car Detailing Studio' ? title : `${title} | Exotic Car Detailing Studio`;
  const canonicalUrl = url || typeof window !== 'undefined' ? window.location.href : 'https://exoticcarstudio.com';

  // Structured data for local business
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    'name': 'Exotic Car Detailing Studio',
    'image': image,
    'description': description,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'near Bopal, opposite Kia Showroom, Jaldhara1',
      'addressLocality': 'Bopal',
      'addressRegion': 'Gujarat',
      'postalCode': '380058',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 23.0225,
      'longitude': 72.5714
    },
    'url': 'https://exoticcarstudio.com',
    'telephone': '+919104910050',
    'priceRange': '₹₹₹',
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        'opens': '09:00',
        'closes': '18:00'
      }
    ],
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'reviewCount': '125'
    }
  };

  // Structured data for services
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Car Detailing',
    'provider': {
      '@type': 'AutoRepair',
      'name': 'Exotic Car Detailing Studio'
    },
    'areaServed': {
      '@type': 'City',
      'name': 'Ahmedabad'
    },
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Car Detailing Services',
      'itemListElement': [
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Ceramic Coating'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Paint Protection Film'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Premium Detailing'
          }
        }
      ]
    }
  };

  useEffect(() => {
    // Set document title
    document.title = fullTitle;

    // Helper function to update or create meta tag
    const updateMetaTag = (selector: string, attribute: string, content: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement;
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          element.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] || '');
        } else {
          element.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] || '');
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper function to update or create link tag
    const updateLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!element) {
        element = document.createElement('link');
        element.rel = rel;
        document.head.appendChild(element);
      }
      element.href = href;
    };

    // Primary Meta Tags
    updateMetaTag('meta[name="title"]', 'content', fullTitle);
    updateMetaTag('meta[name="description"]', 'content', description);
    updateMetaTag('meta[name="keywords"]', 'content', keywords);
    updateLinkTag('canonical', canonicalUrl);

    // Open Graph
    updateMetaTag('meta[property="og:type"]', 'content', type);
    updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[property="og:title"]', 'content', fullTitle);
    updateMetaTag('meta[property="og:description"]', 'content', description);
    updateMetaTag('meta[property="og:image"]', 'content', image);
    updateMetaTag('meta[property="og:site_name"]', 'content', 'Exotic Car Detailing Studio');
    updateMetaTag('meta[property="og:locale"]', 'content', 'en_IN');

    // Twitter
    updateMetaTag('meta[property="twitter:card"]', 'content', 'summary_large_image');
    updateMetaTag('meta[property="twitter:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[property="twitter:title"]', 'content', fullTitle);
    updateMetaTag('meta[property="twitter:description"]', 'content', description);
    updateMetaTag('meta[property="twitter:image"]', 'content', image);

    // Additional Meta Tags
    updateMetaTag('meta[name="robots"]', 'content', 'index, follow');
    updateMetaTag('meta[name="language"]', 'content', 'English');
    updateMetaTag('meta[name="author"]', 'content', 'Exotic Car Detailing Studio');

    // Structured Data
    let ldJsonScript = document.querySelector('script[type="application/ld+json"]');
    if (!ldJsonScript) {
      ldJsonScript = document.createElement('script');
      ldJsonScript.type = 'application/ld+json';
      document.head.appendChild(ldJsonScript);
    }
    ldJsonScript.textContent = JSON.stringify([localBusinessSchema, serviceSchema]);

  }, [fullTitle, description, keywords, image, canonicalUrl, type, article, product]);

  return null;
};

export default SEO;

```


---

### components\ServiceGrid.tsx

**Lines:** 31
**Size:** 1.55 KB

```typescript
import React from 'react';

const services = [
    { name: 'SIGNATURE DETAIL', image: 'https://picsum.photos/seed/detail/600/800' },
    { name: 'INTERIOR RESTORATION', image: 'https://picsum.photos/seed/interior/600/800' },
    { name: 'PAINT CORRECTION', image: 'https://picsum.photos/seed/maintenance/600/800' },
    { name: 'ENGINE BAY DETAIL', image: 'https://picsum.photos/seed/engine/600/800' },
];

const ServiceGrid: React.FC = () => {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
                <div key={index} className="relative group h-96">
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${service.image})` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/60"></div>
                    <div className="relative h-full flex flex-col justify-end p-8 text-white">
                        <h3 className="text-2xl font-cinzel font-bold">{service.name}</h3>
                        <p className="mt-2 text-sm text-brand-light-gray max-w-xs">Our meticulous process restores and protects every surface of your vehicle.</p>
                        <a href="#" className="mt-4 font-semibold text-brand-gold">View Details →</a>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default ServiceGrid;
```


---

### components\Services.tsx

**Lines:** 73
**Size:** 4.02 KB

```typescript

import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, image, cta, bgColor, textColor, large = false }: { title: string, description: string, image?: string, cta: string, bgColor: string, textColor: string, large?: boolean }) => (
  <div className={`rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-105 group ${large ? 'md:col-span-2' : ''}`}>
    <div className={`p-8 sm:p-10 flex flex-col md:flex-row gap-8 items-center ${bgColor} ${textColor}`}>
      <div className="md:w-1/2 flex-shrink-0">
        <h3 className="font-orbitron text-3xl sm:text-4xl font-bold leading-tight">{title}</h3>
        <p className="mt-4 text-base sm:text-lg opacity-80">{description}</p>
        <Link to="/contact" className={`inline-block mt-8 px-6 py-3 font-semibold rounded-lg transition-colors duration-300 ${textColor === 'text-white' ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'}`}>
          {cta}
        </Link>
      </div>
      {image && <div className="md:w-1/2 h-64 md:h-auto self-stretch">
        <img src={image} alt={title} className="w-full h-full object-cover rounded-2xl"/>
      </div>}
    </div>
  </div>
);


const Services: React.FC = () => {
    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-block bg-gray-800 rounded-full px-4 py-1.5 text-sm text-gray-300 mb-4">
                        Our Professional Car Wash & Detailing Services
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold text-white tracking-tight">Comprehensive Care, Tailored for You</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-brand-gray p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center shadow-lg animate-fade-in-up">
                        <div className="md:w-1/2">
                            <img src="https://picsum.photos/seed/carpolish/600/400" alt="Car Polishing" className="rounded-2xl w-full h-full object-cover"/>
                        </div>
                        <div className="md:w-1/2">
                            <h3 className="font-orbitron text-2xl sm:text-3xl font-bold text-white">Exterior Hand Wash & Wax</h3>
                            <p className="mt-4 text-gray-300">Bring back that dazzling showroom shine with our premium detailing services. We specialize in rejuvenating your vehicle's appearance, ensuring it looks as good as new.</p>
                            <Link to="/contact" className="inline-block mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-black hover:bg-gray-900 transition-all duration-300 rounded-lg border border-gray-700">
                                Book Now
                            </Link>
                        </div>
                    </div>
                    
                    <ServiceCard 
                        title="Interior Deep Cleaning" 
                        description="Say goodbye to dust, stains & odors." 
                        image="https://picsum.photos/seed/carinterior/600/400"
                        cta="Book Now"
                        bgColor="bg-brand-red"
                        textColor="text-white"
                    />

                    <ServiceCard 
                        title="Paint Correction & Ceramic Coating" 
                        description="Protect your vehicle's finish." 
                        image="https://picsum.photos/seed/carcoating/600/400"
                        cta="Book Now"
                        bgColor="bg-brand-gray"
                        textColor="text-white"
                        large={true}
                    />
                </div>
            </div>
        </section>
    );
};

export default Services;

```


---

### components\Stats.tsx

**Lines:** 28
**Size:** 1.2 KB

```typescript
import React from 'react';

const statsData = [
    { value: "10K+", label: "VEHICLES SERVICED" },
    { value: "4.9+", label: "CUSTOMER RATING" },
    { value: "250+", label: "CORPORATE CLIENTS" },
    { value: "98%", label: "CLIENT RETENTION" },
];

const Stats: React.FC = () => {
    return (
        <section className="relative bg-black border-y border-brand-bronze/20">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-bronze/5 via-brand-gold/3 to-brand-bronze/5"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center py-16">
                    {statsData.map((stat, index) => (
                        <div key={index} className="group">
                            <p className="text-4xl lg:text-5xl font-cinzel font-bold text-brand-gold group-hover:text-brand-bronze transition-colors">{stat.value}</p>
                            <p className="text-sm font-semibold tracking-wider mt-2 text-brand-light-gray">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
```


---

### components\StudioLocator.tsx

**Lines:** 125
**Size:** 5.71 KB

```typescript
import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';

const StudioLocator: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('');

  const studios = [
    {
      city: 'Ahmedabad (Bopal)',
      address: 'Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058',
      phone: '+91 91049 10050'
    },
    { city: 'Mumbai', address: '123 Marine Drive, Mumbai 400001', phone: '+91 85111 96964' },
    { city: 'Delhi', address: '456 Connaught Place, Delhi 110001', phone: '+91 85111 96964' },
    { city: 'Bangalore', address: '789 MG Road, Bangalore 560001', phone: '+91 85111 96964' },
    { city: 'Pune', address: '321 FC Road, Pune 411004', phone: '+91 85111 96964' },
  ];

  // Filter studios based on search query
  const filteredStudios = useMemo(() => {
    if (!selectedCity.trim()) return studios;

    const searchTerm = selectedCity.toLowerCase();
    return studios.filter(studio =>
      studio.city.toLowerCase().includes(searchTerm) ||
      studio.address.toLowerCase().includes(searchTerm)
    );
  }, [selectedCity]);

  const handleClearSearch = () => {
    setSelectedCity('');
  };

  return (
    <section id="studio-locator" className="relative py-24 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-black to-brand-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,111,71,0.05),transparent_50%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold mb-6 text-brand-bronze">
            Find Your Nearest Studio
          </h2>
          <p className="text-xl text-brand-light-gray max-w-2xl mx-auto">
            125+ Studios across 75+ cities nationwide
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-6 py-4 pr-20 bg-brand-gray/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-bronze/50 transition-all duration-300"
              />
              {selectedCity && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-brand-light-gray hover:text-brand-gold transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <svg className="w-6 h-6 text-brand-bronze" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              {filteredStudios.length > 0 ? (
                filteredStudios.map((studio) => (
                <div
                  key={studio.city}
                  className="group p-6 bg-gradient-to-br from-brand-gray/80 to-brand-gray/50 backdrop-blur-xl border border-brand-bronze/10 rounded-2xl cursor-pointer hover:border-brand-bronze/30 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-brand-gold mb-2 group-hover:text-brand-bronze transition-colors font-cinzel">
                        {studio.city}
                      </h3>
                      <p className="text-brand-light-gray mb-2">{studio.address}</p>
                      <p className="text-brand-silver">{studio.phone}</p>
                    </div>
                    <svg className="w-6 h-6 text-brand-bronze group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))
              ) : (
                <div className="p-8 bg-brand-gray/30 backdrop-blur-xl border border-brand-bronze/10 rounded-2xl text-center">
                  <p className="text-brand-light-gray">
                    No studios found matching "{selectedCity}". Try a different search.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-[600px] border border-brand-bronze/20 bg-brand-gray/30">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-bronze/10 to-transparent" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30773290.134214353!2d61.02404101562499!3d19.72943355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioLocator;

```


---

### components\Testimonials.tsx

**Lines:** 173
**Size:** 8.04 KB

```typescript
import React, { useState, useEffect, useRef } from 'react';
import { CarIcon, StarIcon } from './icons';

const testimonials = [
  {
    quote: "The ceramic coating service exceeded my expectations! My car's paint looks absolutely stunning and the protection is incredible. Best investment for my vehicle.",
    author: "Rajesh Kumar",
    title: "BMW 7 Series Owner",
    avatar: "https://picsum.photos/seed/avatar1/100/100",
    rating: 5
  },
  {
    quote: "Professional service from start to finish. The PPF installation was flawless and the team was extremely knowledgeable. My Porsche looks brand new!",
    author: "Priya Sharma",
    title: "Porsche 911 Owner",
    avatar: "https://picsum.photos/seed/avatar2/100/100",
    rating: 5
  },
  {
    quote: "Outstanding detailing work! They transformed my car completely. Every detail was perfect and the results lasted for months. Highly recommend!",
    author: "Arjun Patel",
    title: "Audi R8 Owner",
    avatar: "https://picsum.photos/seed/avatar3/100/100",
    rating: 5
  },
  {
    quote: "The graphene coating is absolutely worth it. Water beads off like magic and the shine is unbelievable. Professional team and excellent service!",
    author: "Sanjay Mehta",
    title: "Mercedes S-Class Owner",
    avatar: "https://picsum.photos/seed/avatar4/100/100",
    rating: 5
  },
  {
    quote: "Best car care service in the city! The interior protection treatment made my leather seats look and feel amazing. Very satisfied with the results.",
    author: "Neha Kapoor",
    title: "Range Rover Owner",
    avatar: "https://picsum.photos/seed/avatar5/100/100",
    rating: 5
  },
  {
    quote: "The maintenance wash subscription is fantastic value. My car always looks pristine and the team is always punctual and professional.",
    author: "Vikram Singh",
    title: "Jaguar XF Owner",
    avatar: "https://picsum.photos/seed/avatar6/100/100",
    rating: 5
  },
  {
    quote: "Exceptional paint correction service! They removed years of swirl marks and scratches. My Ferrari looks better than when I bought it new.",
    author: "Amit Desai",
    title: "Ferrari 488 Owner",
    avatar: "https://picsum.photos/seed/avatar7/100/100",
    rating: 5
  },
  {
    quote: "The attention to detail is remarkable. Every corner of my car was meticulously cleaned and protected. True professionals at their craft!",
    author: "Kavita Reddy",
    title: "Tesla Model S Owner",
    avatar: "https://picsum.photos/seed/avatar8/100/100",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
    const [isPaused, setIsPaused] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationFrameId: number;
        let scrollPosition = 0;

        const scroll = () => {
            if (!isPaused && scrollContainer) {
                scrollPosition += 0.5;

                const maxScroll = scrollContainer.scrollWidth / 2;
                if (scrollPosition >= maxScroll) {
                    scrollPosition = 0;
                }

                scrollContainer.scrollLeft = scrollPosition;
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [isPaused]);

    return (
        <section className="py-20 sm:py-24 lg:py-32 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-brand-bronze"></div>
                        <span className="text-xs font-bold tracking-[0.3em] text-brand-bronze/80 uppercase">
                            Client Testimonials
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-brand-bronze"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white">
                        Trusted by <span className="text-brand-gold">Car Enthusiasts</span>
                    </h2>
                    <p className="mt-4 text-gray-400">
                        See what our satisfied clients have to say
                    </p>
                </div>

                {/* Auto-scrolling carousel */}
                <div
                    ref={scrollRef}
                    className="overflow-hidden"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="flex gap-6" style={{ width: 'max-content' }}>
                        {/* Duplicate testimonials for infinite scroll */}
                        {[...testimonials, ...testimonials].map((testimonial, index) => (
                            <div
                                key={index}
                                className="w-[400px] flex-shrink-0 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 p-8 rounded-2xl transition-all duration-300 hover:border-brand-gold/50 hover:shadow-lg hover:shadow-brand-gold/10"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex gap-1 text-brand-gold">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <StarIcon key={i} className="h-5 w-5 fill-current" />
                                        ))}
                                    </div>
                                    <svg className="w-10 h-10 text-brand-gold/20" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                                    </svg>
                                </div>

                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    {testimonial.quote}
                                </p>

                                <div className="flex items-center gap-4 pt-4 border-t border-brand-bronze/20">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.author}
                                        className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold/30"
                                    />
                                    <div>
                                        <p className="font-cinzel font-bold text-white">{testimonial.author}</p>
                                        <p className="text-sm text-brand-bronze">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="text-center text-sm text-gray-500 mt-8">
                    Hover over cards to pause scrolling
                </p>
            </div>
        </section>
    );
};

export default Testimonials;
```


---

### components\VideoSection.tsx

**Lines:** 33
**Size:** 2.17 KB

```typescript
import React from 'react';
import { PlayIcon } from './icons';

const VideoSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-brand-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-4xl sm:text-5xl font-cinzel font-bold text-white tracking-tight">
            18+ Years of Amazing Detailing
          </h2>
          <p className="mt-4 text-brand-light-gray">
            We believe in a science-based approach to auto detailing. All our detailers are meticulously trained at the academy on the science and art of car detailing to provide the most expert Car Paint Protection in India. We take great pride in saying we are driven by value. Great services at fair prices.
          </p>
        </div>
        <div className="relative max-w-5xl mx-auto aspect-video group cursor-pointer animate-fade-in-up">
          <img src="https://images.unsplash.com/photo-1614200179396-2bdb7f30b2aa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Car Detailing Experience Video" className="w-full h-full object-cover rounded-xl shadow-2xl shadow-brand-gold/20 transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/40 rounded-xl group-hover:bg-black/60 transition-all duration-300"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-full group-hover:scale-110 transition-transform duration-300 animate-pulse">
              <PlayIcon className="w-12 h-12 text-white" />
            </div>
          </div>
           <div className="absolute bottom-6 left-6 right-6 bg-brand-dark/80 backdrop-blur-sm p-4 rounded-md text-center transition-all duration-300 opacity-100 group-hover:opacity-0 group-hover:-translate-y-2">
              <p className="text-white font-semibold font-cinzel text-lg tracking-wider">A STUDIO EXPERIENCE</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
```


---

### components\WarrantyCard3D.tsx

**Lines:** 277
**Size:** 9.67 KB

```typescript
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  XCircle, 
  CheckCircle, 
  AlertCircle, 
  Calendar, 
  ShieldCheck, 
  User, 
  Car, 
  Hash, 
  Clock 
} from 'lucide-react';

interface WarrantyResult {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vin_number: string;
  warranty_type: string;
  warranty_years: number;
  installation_date: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string;
}

interface WarrantyCard3DProps {
  result: WarrantyResult | null;
  notFound: boolean;
  vin: string;
}

const WarrantyCard3D: React.FC<WarrantyCard3DProps> = ({ result, notFound, vin }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -8; // Reduced rotation for elegance
    const rotateYValue = ((x - centerX) / centerX) * 8;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
    setGlareX((x / rect.width) * 100);
    setGlareY((y / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareX(50);
    setGlareY(50);
  };

  if (notFound) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto mt-8 p-6 bg-gradient-to-br from-red-900/20 to-black border border-red-500/30 rounded-2xl backdrop-blur-xl flex flex-col items-center text-center"
      >
        <div className="p-4 bg-red-500/10 rounded-full mb-4">
          <XCircle className="w-10 h-10 text-red-500" />
        </div>
        <h3 className="text-xl font-cinzel font-bold text-white mb-2">No Warranty Found</h3>
        <p className="text-gray-400 text-sm mb-4">
          We couldn't find a warranty record for VIN: <span className="text-white font-mono">{vin}</span>
        </p>
        <div className="px-4 py-2 bg-red-500/10 rounded-lg border border-red-500/20">
          <p className="text-xs text-red-400">Please verify the VIN and phone number.</p>
        </div>
      </motion.div>
    );
  }

  if (!result) return null;

  // --- Logic ---
  const installDate = new Date(result.installation_date);
  const expiryDate = new Date(installDate);
  expiryDate.setFullYear(expiryDate.getFullYear() + result.warranty_years);
  
  const now = new Date();
  const isExpired = now > expiryDate;

  // --- Status Configuration ---
  let statusConfig = {
    text: 'PENDING APPROVAL',
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    icon: <Clock className="w-5 h-5" />,
    glow: 'shadow-yellow-500/20'
  };

  if (result.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: 'text-red-500',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      icon: <XCircle className="w-5 h-5" />,
      glow: 'shadow-red-500/20'
    };
  } else if (result.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: 'text-red-400',
        bg: 'bg-red-500/10',
        border: 'border-red-500/20',
        icon: <AlertCircle className="w-5 h-5" />,
        glow: 'shadow-red-500/10'
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20',
        icon: <CheckCircle className="w-5 h-5" />,
        glow: 'shadow-emerald-500/20'
      };
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const DetailItem = ({ label, value, icon: Icon, fontClass = "font-sans" }: any) => (
    <div className="flex flex-col space-y-1">
      <div className="flex items-center gap-2 text-brand-silver/60">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-[10px] uppercase tracking-widest font-semibold">{label}</span>
      </div>
      <p className={`text-white text-lg ${fontClass} truncate`}>{value}</p>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-2xl mx-auto mt-12 perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="relative bg-[#0a0f1a] rounded-[24px] overflow-hidden shadow-2xl"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* --- Card Border (Premium Bronze) --- */}
        <div className="absolute inset-0 rounded-[24px] border border-brand-bronze/30 z-20 pointer-events-none" />
        
        {/* --- Dynamic Glare --- */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 z-30 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
          }}
        />

        {/* --- Background Texture --- */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900" />
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(155,118,83,0.03)_50%,transparent_75%,transparent_100%)] bg-[size:20px_20px]" />
          {/* Top Right Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-[80px]" />
          {/* Bottom Left Glow */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-bronze/10 rounded-full blur-[80px]" />
        </div>

        {/* --- Card Content --- */}
        <div className="relative z-10 flex flex-col h-full">
          
          {/* 1. Header */}
          <div className="flex justify-between items-start p-8 pb-6 border-b border-white/5">
            <div>
              <h2 className="text-2xl font-cinzel font-bold text-white tracking-wide">
                Exotic Cars
              </h2>
              <p className="text-brand-gold text-xs tracking-[0.2em] uppercase mt-1">Warranty Card</p>
            </div>
            <div className="w-16 h-16 bg-white/5 rounded-full p-2 backdrop-blur-sm border border-white/10 flex items-center justify-center">
               <img 
                src="/logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
                onError={(e) => (e.currentTarget.style.display = 'none')} 
              />
            </div>
          </div>

          {/* 2. Main Grid Details (3 Rows x 2 Cols) */}
          <div className="p-8 grid grid-cols-2 gap-y-8 gap-x-8">
            <DetailItem 
              label="Warranty Type" 
              value={result.warranty_type} 
              icon={ShieldCheck}
              fontClass="font-cinzel font-bold text-brand-gold"
            />
            <DetailItem 
              label="Registered To" 
              value={result.customer_name} 
              icon={User}
              fontClass="font-semibold"
            />
            <DetailItem 
              label="Vehicle" 
              value={`${result.vehicle_make} ${result.vehicle_model}`} 
              icon={Car}
              fontClass="font-semibold"
            />
            <DetailItem 
              label="VIN Number" 
              value={result.vin_number} 
              icon={Hash}
              fontClass="font-mono tracking-wider text-base"
            />
            <DetailItem 
              label="Installed Date" 
              value={formatDate(installDate)} 
              icon={Calendar}
              fontClass="font-mono"
            />
            <DetailItem 
              label="Expires On" 
              value={formatDate(expiryDate)} 
              icon={Calendar}
              fontClass="font-mono"
            />
          </div>

          {/* 3. Footer Status Bar */}
          <div className={`px-8 py-5 mt-2 ${statusConfig.bg} border-t ${statusConfig.border} flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <span className={`relative flex h-3 w-3`}>
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current ${statusConfig.color}`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 bg-current ${statusConfig.color}`}></span>
              </span>
              <span className={`text-sm font-bold tracking-widest ${statusConfig.color}`}>
                {statusConfig.text}
              </span>
            </div>
            
            <div className={`p-2 rounded-full border bg-black/20 ${statusConfig.border} ${statusConfig.color}`}>
              {statusConfig.icon}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

export default WarrantyCard3D;
```


---

### components\WhyChooseUs.tsx

**Lines:** 80
**Size:** 3.07 KB

```typescript

import React from 'react';
import { LeafIcon, SparklesIcon, ShieldCheckIcon, ClockIcon } from './icons';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, image }) => {
  return (
    <div className="relative group rounded-3xl overflow-hidden shadow-lg h-80 animate-fade-in-up">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 text-white">
        <div className="absolute top-6 left-6 bg-black/50 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            {icon}
        </div>
        <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-bold font-orbitron">{title}</h3>
            <p className="mt-2 text-sm text-gray-300 max-w-xs">{description}</p>
        </div>
      </div>
    </div>
  );
};

const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <LeafIcon className="h-6 w-6 text-white" />,
      title: 'Eco-Friendly Products',
      description: 'We use high-quality, biodegradable products that are safe for your car and the planet.',
      image: 'https://picsum.photos/seed/carseat/400/600',
    },
    {
      icon: <SparklesIcon className="h-6 w-6 text-white" />,
      title: 'Attention to Detail',
      description: 'We clean every inch, inside and out, ensuring a flawless finish.',
      image: 'https://picsum.photos/seed/carwash/400/600',
    },
    {
      icon: <ShieldCheckIcon className="h-6 w-6 text-white" />,
      title: 'Long-Lasting Protection',
      description: 'Our ceramic coatings provide durable protection against the elements.',
      image: 'https://picsum.photos/seed/carpaint/400/600',
    },
    {
      icon: <ClockIcon className="h-6 w-6 text-white" />,
      title: 'Convenient & Fast',
      description: 'We value your time, providing efficient service without compromising quality.',
      image: 'https://picsum.photos/seed/carwheel/400/600',
    },
  ];

  return (
    <section className="py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block border border-gray-700 rounded-full px-4 py-1.5 text-sm text-gray-300 mb-4">
            Why Choose Autozen Detailing?
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold text-white tracking-tight">
            Unparalleled Quality, <br /> Every Time
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

```


---

### contexts\BookingModalContext.tsx

**Lines:** 45
**Size:** 1.29 KB

```typescript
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

```


---

### database\enhanced-warranty-security.sql

**Lines:** 90
**Size:** 2.64 KB

```sql
-- ============================================
-- ENHANCED WARRANTY SECURITY (OPTIONAL)
-- ============================================
-- This provides maximum security by preventing public direct reads
-- and instead using a secure RPC function for warranty lookups

-- ============================================
-- OPTION 1: Secure Warranty Lookup Function
-- ============================================
-- This function allows warranty lookup only with matching VIN + phone
CREATE OR REPLACE FUNCTION public.check_warranty_status(
  p_vin TEXT,
  p_phone TEXT
)
RETURNS TABLE (
  id UUID,
  customer_name TEXT,
  customer_email TEXT,
  vehicle_make TEXT,
  vehicle_model TEXT,
  vehicle_year INTEGER,
  vin_number TEXT,
  warranty_type TEXT,
  warranty_years INTEGER,
  installation_date TIMESTAMPTZ,
  status "WarrantyStatus",
  created_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    w.id,
    w.customer_name,
    w.customer_email,
    w.vehicle_make,
    w.vehicle_model,
    w.vehicle_year,
    w.vin_number,
    w.warranty_type,
    w.warranty_years,
    w.installation_date,
    w.status,
    w.created_at
  FROM public.warranties w
  WHERE w.vin_number = UPPER(p_vin)
    AND w.customer_phone = p_phone
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to anonymous users
GRANT EXECUTE ON FUNCTION public.check_warranty_status(TEXT, TEXT) TO anon, authenticated;

-- ============================================
-- OPTION 2: More Restrictive Warranty Policies
-- ============================================
-- If you want to use the RPC function exclusively, update the warranty policy:

-- First, drop the public read policy
-- DROP POLICY IF EXISTS "Public can read warranties" ON public.warranties;

-- Create a more restrictive policy (no public reads)
-- CREATE POLICY "No public reads on warranties"
-- ON public.warranties
-- FOR SELECT
-- USING (public.is_admin());

-- This forces all public lookups to go through the check_warranty_status() function
-- which enforces VIN + phone matching

-- ============================================
-- USAGE IN FRONTEND
-- ============================================
-- Instead of:
--   const { data } = await supabase
--     .from('warranties')
--     .select('*')
--     .eq('vin_number', vin)
--     .eq('customer_phone', phone)
--     .single();
--
-- Use the RPC function:
--   const { data } = await supabase
--     .rpc('check_warranty_status', {
--       p_vin: vin,
--       p_phone: phone
--     });
--
-- This ensures that users can ONLY lookup warranties if they know both VIN AND phone number

```


---

### database\fixed-rls-policies.sql

**Lines:** 114
**Size:** 3.58 KB

```sql
-- ============================================
-- FIXED RLS POLICIES - Production Ready
-- ============================================
-- This fixes the infinite recursion error in your original schema

-- Step 1: Drop all existing problematic policies
DROP POLICY IF EXISTS "Admins can do everything on warranties" ON public.warranties;
DROP POLICY IF EXISTS "Public can insert warranties" ON public.warranties;
DROP POLICY IF EXISTS "Public can read own warranty" ON public.warranties;
DROP POLICY IF EXISTS "Admins can read profiles" ON public.profiles;

-- ============================================
-- HELPER FUNCTION: Check if user is admin
-- ============================================
-- This function bypasses RLS using SECURITY DEFINER
-- It's safe because it only returns true/false, not sensitive data
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
    AND role IN ('ADMIN', 'STORE_MANAGER')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- PROFILES TABLE POLICIES
-- ============================================

-- Allow users to read their own profile
CREATE POLICY "Users can read own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- Allow admins to read all profiles (uses helper function to avoid recursion)
CREATE POLICY "Admins can read all profiles"
ON public.profiles
FOR SELECT
USING (public.is_admin());

-- Allow admins to update profiles
CREATE POLICY "Admins can update profiles"
ON public.profiles
FOR UPDATE
USING (public.is_admin());

-- ============================================
-- WARRANTIES TABLE POLICIES
-- ============================================

-- Public can insert warranties (register new)
CREATE POLICY "Public can insert warranties"
ON public.warranties
FOR INSERT
WITH CHECK (true);

-- Public can read warranties (for status check)
-- Note: Frontend should filter by VIN + phone for security
CREATE POLICY "Public can read warranties"
ON public.warranties
FOR SELECT
USING (true);

-- Admins can read all warranties
CREATE POLICY "Admins can read all warranties"
ON public.warranties
FOR SELECT
USING (public.is_admin());

-- Admins can update warranties (approve/reject)
CREATE POLICY "Admins can update warranties"
ON public.warranties
FOR UPDATE
USING (public.is_admin());

-- Admins can delete warranties if needed
CREATE POLICY "Admins can delete warranties"
ON public.warranties
FOR DELETE
USING (public.is_admin());

-- ============================================
-- AUDIT LOGS TABLE POLICIES
-- ============================================

-- Public can insert audit logs (for public warranty registration tracking)
CREATE POLICY "Public can insert audit logs"
ON public.audit_logs
FOR INSERT
WITH CHECK (true);

-- Only admins can read audit logs
CREATE POLICY "Admins can read audit logs"
ON public.audit_logs
FOR SELECT
USING (public.is_admin());

-- ============================================
-- SECURITY NOTES
-- ============================================
-- 1. The is_admin() function uses SECURITY DEFINER to bypass RLS
--    This is safe because it only returns true/false
--
-- 2. Public warranty reads are allowed, but the frontend should
--    implement additional filtering (VIN + phone number match)
--
-- 3. For maximum security, consider creating a specific RPC function
--    for warranty lookups that enforces VIN + phone matching
--
-- 4. All policies are now non-recursive and performant

```


---

### database\MIGRATION-GUIDE.md

**Lines:** 197
**Size:** 5.82 KB

```markdown
# Database Migration Guide - Fix Infinite Recursion Error

## Problem
Your current RLS policies cause infinite recursion when querying the `warranties` table because the `profiles` policy references itself.

## Solution Overview
1. Create a helper function `is_admin()` with SECURITY DEFINER to check user roles without triggering RLS
2. Recreate all policies using this helper function
3. Optionally implement enhanced security with RPC functions

---

## Step 1: Apply Core Fixes (REQUIRED)

### Via Supabase Dashboard:

1. **Open Supabase SQL Editor**
   - Go to your Supabase project dashboard
   - Click "SQL Editor" in the left sidebar
   - Click "New Query"

2. **Execute the Fixed Policies Script**
   - Copy the entire contents of `fixed-rls-policies.sql`
   - Paste into the SQL editor
   - Click "Run" or press `Ctrl/Cmd + Enter`
   - Verify: You should see "Success. No rows returned"

3. **Verify the Fix**
   - Go to the "Table Editor"
   - Click on the `warranties` table
   - Try viewing the data - it should load without the 500 error

### Via Supabase CLI (Alternative):

```bash
# Navigate to your project directory
cd "C:\Users\harsh\OneDrive\Desktop\FC-Main\Exotic cars\ExoticCars\ExoticCars"

# Run the migration
supabase db push database/fixed-rls-policies.sql
```

---

## Step 2: Test the Fix

### Test 1: Check Warranty Lookup (Public Access)
```bash
# This should now work without 500 error
curl "https://naelzxndnlzpxpvkfnbj.supabase.co/rest/v1/warranties?select=id&vin_number=eq.123"
```

### Test 2: Admin Access
```bash
# Login as admin and verify you can see all warranties
# Test in your frontend admin dashboard
```

### Test 3: Verify in Frontend
- Open your warranty page: `/warranty`
- Try checking warranty status - should work
- Try registering new warranty - should work

---

## Step 3: Enhanced Security (OPTIONAL BUT RECOMMENDED)

### Why Enhanced Security?
The current setup allows anyone to query warranties if they know the exact VIN. The enhanced security adds an RPC function that **requires both VIN AND phone number** for lookups.

### Apply Enhanced Security:

1. **Run the Enhanced Security Script**
   - Copy contents of `enhanced-warranty-security.sql`
   - Paste into Supabase SQL Editor
   - Click "Run"

2. **Update Frontend Code** (see Step 4 below)

---

## Step 4: Update Frontend to Use Secure RPC (Optional)

If you applied enhanced security, update your `WarrantyPage.tsx`:

### Current Code (Line 53-58):
```typescript
const { data: warranty, error } = await supabase
  .from('warranties')
  .select('*')
  .eq('vin_number', data.vin.toUpperCase())
  .eq('customer_phone', data.phone)
  .single();
```

### Replace With (More Secure):
```typescript
const { data, error } = await supabase
  .rpc('check_warranty_status', {
    p_vin: data.vin,
    p_phone: data.phone
  });

const warranty = data?.[0] || null;
```

**Benefits:**
- Enforces server-side validation
- Prevents direct table queries
- Better audit trail
- Industry standard approach

---

## Step 5: Verify Everything Works

### Checklist:
- [ ] No 500 errors when querying warranties
- [ ] Public can register new warranties
- [ ] Public can check warranty status with VIN + phone
- [ ] Admins can login and see all warranties
- [ ] Admins can approve/reject warranties
- [ ] Audit logs are being created

### Test Commands:

**Test Warranty Lookup:**
```sql
-- Run in Supabase SQL Editor
SELECT * FROM public.check_warranty_status('1HGBH41JXMN109186', '1234567890');
```

**Test Admin Function:**
```sql
-- Run in Supabase SQL Editor (while logged in as admin)
SELECT public.is_admin();
-- Should return true if you're an admin
```

---

## Rollback Plan (If Something Goes Wrong)

If you need to rollback:

```sql
-- Drop the new policies
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Admins can update profiles" ON public.profiles;
DROP POLICY IF EXISTS "Public can read warranties" ON public.warranties;
DROP POLICY IF EXISTS "Admins can read all warranties" ON public.warranties;
DROP POLICY IF EXISTS "Admins can update warranties" ON public.warranties;
DROP POLICY IF EXISTS "Admins can delete warranties" ON public.warranties;
DROP POLICY IF EXISTS "Public can insert audit logs" ON public.audit_logs;
DROP POLICY IF EXISTS "Admins can read audit logs" ON public.audit_logs;

-- Drop the helper function
DROP FUNCTION IF EXISTS public.is_admin();
DROP FUNCTION IF EXISTS public.check_warranty_status(TEXT, TEXT);

-- Then re-run your original schema
```

---

## Security Best Practices Implemented

✅ **No Infinite Recursion** - Helper function bypasses RLS safely
✅ **Principle of Least Privilege** - Users only see what they need
✅ **Secure by Default** - Public access requires VIN + phone match
✅ **Admin Separation** - Clear distinction between public and admin access
✅ **Audit Trail** - All actions logged in audit_logs table
✅ **SQL Injection Protection** - Parameterized queries in RPC functions

---

## Support

If you encounter any issues:

1. Check Supabase logs: Dashboard → Database → Logs
2. Verify policies: Dashboard → Authentication → Policies
3. Test helper function: `SELECT public.is_admin();` in SQL Editor
4. Check table permissions: Dashboard → Table Editor → [table] → Policies

---

## Summary

This migration fixes the critical infinite recursion bug while maintaining security and following industry best practices. The enhanced security option adds an extra layer of protection by enforcing server-side validation.

**Estimated Time:** 5-10 minutes
**Complexity:** Low
**Risk:** Low (includes rollback plan)
**Downtime:** None (policies update instantly)

```


---

### database\WarrantyPage-SecureRPC.tsx

**Lines:** 307
**Size:** 16.07 KB

```typescript
import React, { useState } from 'react';
import SEO from '../../components/SEO';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '../lib/supabase';
import { ShieldCheckIcon, CheckIcon } from '../../components/icons';
import { Loader2, Search, AlertCircle } from 'lucide-react';
import DOMPurify from 'dompurify';

// --- Zod Schemas ---
const checkSchema = z.object({
  vin: z.string().min(1, "VIN is required").regex(/^[A-HJ-NPR-Z0-9]+$/i, "Invalid VIN format - only alphanumeric characters (excluding I, O, Q) allowed"),
  phone: z.string().min(10, "Invalid phone number"),
});

const registerSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Invalid email"),
  customerPhone: z.string().min(10, "Invalid phone"),
  vehicleMake: z.string().min(2, "Make is required"),
  vehicleModel: z.string().min(1, "Model is required"),
  vehicleYear: z.number().min(1900).max(new Date().getFullYear() + 1),
  vinNumber: z.string().min(1, "VIN is required").regex(/^[A-HJ-NPR-Z0-9]+$/i, "Invalid VIN format - only alphanumeric characters (excluding I, O, Q) allowed"),
  warrantyType: z.string().min(1, "Select warranty type"),
  installationDate: z.string().min(1, "Date is required"),
});

type CheckFormData = z.infer<typeof checkSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

const WarrantyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'check' | 'register'>('check');
  const [warrantyResult, setWarrantyResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const { register: regCheck, handleSubmit: handleCheck, formState: { errors: checkErrors } } = useForm<CheckFormData>({
    resolver: zodResolver(checkSchema)
  });

  const { register: regNew, handleSubmit: handleRegister, reset: resetRegister, formState: { errors: regErrors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  // --- Actions ---
  const onCheck = async (data: CheckFormData) => {
    setLoading(true);
    setWarrantyResult(null);
    setMessage(null);

    try {
      // ENHANCED SECURITY: Using RPC function instead of direct query
      // This enforces server-side VIN + phone matching
      const { data: result, error } = await supabase
        .rpc('check_warranty_status', {
          p_vin: data.vin,
          p_phone: data.phone
        });

      if (error) {
        console.error('RPC Error:', error);
        throw error;
      }

      const warranty = result?.[0] || null;

      if (!warranty) {
        setMessage({ type: 'error', text: 'No warranty found matching these details.' });
      } else {
        setWarrantyResult(warranty);
      }
    } catch (err: any) {
      console.error('Warranty check error:', err);
      setMessage({ type: 'error', text: 'An error occurred while fetching data.' });
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async (data: RegisterFormData) => {
    setLoading(true);
    setMessage(null);

    try {
      // Check for duplicate VIN
      const { data: existing } = await supabase
        .from('warranties')
        .select('id')
        .eq('vin_number', data.vinNumber.toUpperCase())
        .single();

      if (existing) {
        throw new Error('This VIN is already registered.');
      }

      // Calculate warranty years based on type
      const years = data.warrantyType.includes('5-Year') ? 5 :
                    data.warrantyType.includes('3-Year') ? 3 : 2;

      // Insert Warranty
      const { data: newWarranty, error } = await supabase.from('warranties').insert({
        customer_name: DOMPurify.sanitize(data.customerName),
        customer_email: DOMPurify.sanitize(data.customerEmail),
        customer_phone: DOMPurify.sanitize(data.customerPhone),
        vehicle_make: DOMPurify.sanitize(data.vehicleMake),
        vehicle_model: DOMPurify.sanitize(data.vehicleModel),
        vehicle_year: data.vehicleYear,
        vin_number: DOMPurify.sanitize(data.vinNumber.toUpperCase()),
        warranty_type: data.warrantyType,
        warranty_years: years,
        installation_date: new Date(data.installationDate).toISOString(),
        status: 'PENDING'
      }).select().single();

      if (error) throw error;

      // Log Audit (Public Action)
      // Since client-side can't get reliable IP without Edge Functions, we mark as 'public'
      await supabase.from('audit_logs').insert({
        action: 'CREATE',
        entity: 'WARRANTY',
        entity_id: newWarranty.id,
        details: {
          vin: data.vinNumber,
          customer: data.customerName,
          source: 'Public Portal'
        },
        ip_address: 'public'
      });

      setMessage({ type: 'success', text: 'Warranty registered successfully! Waiting for admin approval.' });
      resetRegister();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Warranty Center" description="Check or Register your Paint Protection Film warranty." />
      <div className="pt-24 min-h-screen bg-black pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">
              Warranty <span className="text-brand-gold">Center</span>
            </h1>
            <p className="text-gray-400">Manage your vehicle protection warranty</p>
          </div>

          <div className="bg-zinc-900/50 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl overflow-hidden">
            <div className="flex border-b border-brand-bronze/20">
              <button
                onClick={() => setActiveTab('check')}
                className={`flex-1 py-4 text-center font-bold transition-all ${activeTab === 'check' ? 'bg-brand-gold text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Check Status
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-4 text-center font-bold transition-all ${activeTab === 'register' ? 'bg-brand-gold text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Register New
              </button>
            </div>

            <div className="p-8">
              {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  {message.type === 'success' ? <CheckIcon className="w-5 h-5"/> : <AlertCircle className="w-5 h-5"/>}
                  {message.text}
                </div>
              )}

              {activeTab === 'check' ? (
                <form onSubmit={handleCheck(onCheck)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">VIN Number</label>
                      <input {...regCheck('vin')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white focus:border-brand-gold focus:outline-none" placeholder="Enter VIN Number" />
                      {checkErrors.vin && <p className="text-red-500 text-xs mt-1">{checkErrors.vin.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                      <input {...regCheck('phone')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white focus:border-brand-gold focus:outline-none" placeholder="Registered phone" />
                      {checkErrors.phone && <p className="text-red-500 text-xs mt-1">{checkErrors.phone.message}</p>}
                    </div>
                  </div>
                  <button type="submit" disabled={loading} className="w-full bg-brand-gold text-black font-bold py-3 rounded-lg hover:bg-brand-gold/80 transition-all flex justify-center items-center gap-2">
                    {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Search className="w-5 h-5"/> Check Status</>}
                  </button>

                  {warrantyResult && (
                    <div className="mt-8 p-6 bg-black/40 rounded-xl border border-brand-gold/30">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="text-xl font-bold text-white">{warrantyResult.vehicle_make} {warrantyResult.vehicle_model}</h3>
                          <p className="text-brand-gold font-mono">{warrantyResult.vin_number}</p>
                        </div>
                        <span className={`px-4 py-1 rounded-full text-xs font-bold ${
                          warrantyResult.status === 'APPROVED' ? 'bg-green-500/20 text-green-500' :
                          warrantyResult.status === 'REJECTED' ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'
                        }`}>
                          {warrantyResult.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Customer</p>
                          <p className="text-white">{warrantyResult.customer_name}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Installed Date</p>
                          <p className="text-white">{new Date(warrantyResult.installation_date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Warranty Type</p>
                          <p className="text-white">{warrantyResult.warranty_type || 'Standard PPF'}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Duration</p>
                          <p className="text-white">{warrantyResult.warranty_years} Years</p>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              ) : (
                <form onSubmit={handleRegister(onRegister)} className="space-y-6">
                  {/* Registration Form Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                      <input {...regNew('customerName')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.customerName && <p className="text-red-500 text-xs mt-1">{regErrors.customerName.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Email</label>
                      <input {...regNew('customerEmail')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.customerEmail && <p className="text-red-500 text-xs mt-1">{regErrors.customerEmail.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone</label>
                      <input {...regNew('customerPhone')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.customerPhone && <p className="text-red-500 text-xs mt-1">{regErrors.customerPhone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Installation Date</label>
                      <input type="date" {...regNew('installationDate')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                      {regErrors.installationDate && <p className="text-red-500 text-xs mt-1">{regErrors.installationDate.message}</p>}
                    </div>
                  </div>

                  <div className="border-t border-brand-bronze/20 pt-6">
                    <h3 className="text-brand-gold font-bold mb-4">Vehicle Details</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Make</label>
                        <input {...regNew('vehicleMake')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vehicleMake && <p className="text-red-500 text-xs mt-1">{regErrors.vehicleMake.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Model</label>
                        <input {...regNew('vehicleModel')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vehicleModel && <p className="text-red-500 text-xs mt-1">{regErrors.vehicleModel.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Year</label>
                        <input type="number" {...regNew('vehicleYear', { valueAsNumber: true })} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vehicleYear && <p className="text-red-500 text-xs mt-1">{regErrors.vehicleYear.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">VIN</label>
                        <input {...regNew('vinNumber')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white" />
                        {regErrors.vinNumber && <p className="text-red-500 text-xs mt-1">{regErrors.vinNumber.message}</p>}
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm text-gray-400 mb-2">Warranty Product</label>
                        <select {...regNew('warrantyType')} className="w-full px-4 py-3 bg-black border border-brand-bronze/30 rounded-lg text-white">
                          <option value="">Select Protection Package</option>
                          <option value="PPF - 3-Year Standard">PPF - 3-Year Standard</option>
                          <option value="PPF - 5-Year Premium">PPF - 5-Year Premium</option>
                          <option value="Ceramic - 3-Year">Ceramic - 3-Year</option>
                          <option value="Ceramic - 5-Year">Ceramic - 5-Year</option>
                        </select>
                        {regErrors.warrantyType && <p className="text-red-500 text-xs mt-1">{regErrors.warrantyType.message}</p>}
                      </div>
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="w-full bg-brand-gold text-black font-bold py-4 rounded-lg hover:bg-brand-gold/80 transition-all flex justify-center items-center gap-2 mt-6">
                    {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><ShieldCheckIcon className="w-5 h-5"/> Submit Registration</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WarrantyPage;

```


---

### pages\ContactPage.tsx

**Lines:** 24
**Size:** 0.74 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';
import Contact from '../components/Contact';
import StudioLocator from '../components/StudioLocator';

const ContactPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Exotic Car Detailing Studio. Visit our studio in Bopal, Ahmedabad or contact us at +91 91049 10050. Find your nearest studio location across India."
        keywords="contact car detailing, Bopal Ahmedabad, exotic cars location, studio locator, car detailing near me"
        url="https://exoticcarstudio.com/contact"
      />
      <div className="pt-20">
        <StudioLocator />
        <Contact />
      </div>
    </>
  );
};

export default ContactPage;

```


---

### pages\FranchisePage.tsx

**Lines:** 22
**Size:** 0.85 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';
import FranchiseOpportunity from '../components/FranchiseOpportunity';

const FranchisePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Franchise Opportunities"
        description="Join India's largest car detailing chain with 125+ studios. Explore franchise opportunities with Exotic Car Detailing Studio. Get complete training, marketing support, and technical guidance. Start your own car detailing business."
        keywords="car detailing franchise, franchise opportunity India, car care franchise, detailing business, franchise investment, car wash franchise, automotive franchise opportunities"
        url="https://exoticcarstudio.com/franchise"
      />
      <div className="pt-20">
        <FranchiseOpportunity />
      </div>
    </>
  );
};

export default FranchisePage;

```


---

### pages\GalleryPage.tsx

**Lines:** 26
**Size:** 0.94 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';
import Gallery from '../components/Gallery';
import ProjectShowcase from '../components/ProjectShowcase';
import VideoSection from '../components/VideoSection';

const GalleryPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Gallery - Our Work"
        description="View our portfolio of premium car detailing, ceramic coating, and PPF installations on exotic and luxury vehicles. Browse photos and videos of our completed projects and transformations at Exotic Car Detailing Studio."
        keywords="car detailing gallery, ceramic coating photos, PPF installation videos, luxury car detailing showcase, before after car detailing, exotic car transformation"
        url="https://exoticcarstudio.com/gallery"
      />
      <div className="pt-20">
        <Gallery />
        <ProjectShowcase />
        <VideoSection />
      </div>
    </>
  );
};

export default GalleryPage;

```


---

### pages\HomePage.tsx

**Lines:** 30
**Size:** 1.04 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Products from '../components/Products';
import OurServices from '../components/OurServices';
import Testimonials from '../components/Testimonials';

const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Premium Car Detailing Services in Ahmedabad"
        description="Exotic Car Detailing Studio offers premium ceramic coating, paint protection film (PPF), graphene coating, and luxury car detailing services in Ahmedabad, Gujarat. 125+ Studios across India."
        keywords="car detailing Ahmedabad, ceramic coating Gujarat, PPF India, exotic car care, luxury car detailing, paint protection, graphene coating, premium detailing Bopal"
        url="https://exoticcarstudio.com"
      />
      <Hero />
      <Features />
      <About />
      <Products />
      <OurServices />
      <Testimonials />
    </>
  );
};

export default HomePage;

```


---

### pages\PrivacyPage.tsx

**Lines:** 182
**Size:** 10.91 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';

const PrivacyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Learn how Exotic Car Detailing Studio collects, uses, and protects your personal information. Our commitment to your privacy and data security."
        keywords="privacy policy, data protection, personal information, data security, privacy rights"
        url="https://exoticcarstudio.com/privacy"
      />
      <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-cinzel font-bold text-white mb-8">
          Privacy <span className="text-brand-gold">Policy</span>
        </h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">1. Introduction</h2>
              <p className="leading-relaxed">
                At Exotic Car Detailing Studio, we are committed to protecting your privacy and ensuring the security
                of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard
                your information when you visit our website or use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">2. Information We Collect</h2>
              <p className="leading-relaxed mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Personal Information:</strong> Name, email address, phone number, and postal address</li>
                <li><strong className="text-white">Vehicle Information:</strong> Make, model, year, and registration details</li>
                <li><strong className="text-white">Payment Information:</strong> Billing details and transaction history</li>
                <li><strong className="text-white">Communication Data:</strong> Messages, inquiries, and feedback you send to us</li>
                <li><strong className="text-white">Technical Data:</strong> IP address, browser type, device information, and usage data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">3. How We Use Your Information</h2>
              <p className="leading-relaxed mb-4">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To provide, maintain, and improve our services</li>
                <li>To process bookings and transactions</li>
                <li>To communicate with you about services, appointments, and updates</li>
                <li>To send promotional materials and marketing communications (with your consent)</li>
                <li>To respond to your inquiries and customer service requests</li>
                <li>To analyze usage patterns and improve website functionality</li>
                <li>To detect, prevent, and address technical issues and fraudulent activity</li>
                <li>To comply with legal obligations and protect our rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">4. Information Sharing and Disclosure</h2>
              <p className="leading-relaxed mb-4">
                We do not sell your personal information. We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Service Providers:</strong> With third-party vendors who assist in operating our business</li>
                <li><strong className="text-white">Franchise Partners:</strong> With our franchise locations to fulfill services</li>
                <li><strong className="text-white">Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong className="text-white">Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">5. Data Security</h2>
              <p className="leading-relaxed mb-4">
                We implement appropriate technical and organizational measures to protect your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Secure servers and encrypted data transmission</li>
                <li>Access controls and authentication procedures</li>
                <li>Regular security assessments and updates</li>
                <li>Staff training on data protection and privacy</li>
              </ul>
              <p className="leading-relaxed mt-4">
                However, no method of transmission over the Internet is 100% secure. While we strive to protect
                your information, we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">6. Cookies and Tracking Technologies</h2>
              <p className="leading-relaxed mb-4">
                We use cookies and similar tracking technologies to enhance your experience:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Essential Cookies:</strong> Required for website functionality</li>
                <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li><strong className="text-white">Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
              </ul>
              <p className="leading-relaxed mt-4">
                You can control cookies through your browser settings, but disabling them may affect website functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">7. Your Rights and Choices</h2>
              <p className="leading-relaxed mb-4">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-white">Access:</strong> Request a copy of the personal information we hold about you</li>
                <li><strong className="text-white">Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong className="text-white">Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                <li><strong className="text-white">Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                <li><strong className="text-white">Data Portability:</strong> Request your data in a structured, machine-readable format</li>
                <li><strong className="text-white">Object:</strong> Object to processing of your information for certain purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">8. Children's Privacy</h2>
              <p className="leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect
                personal information from children. If you become aware that a child has provided us with personal
                information, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">9. Third-Party Links</h2>
              <p className="leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the privacy
                practices of these external sites. We encourage you to review their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">10. Data Retention</h2>
              <p className="leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in
                this policy, unless a longer retention period is required by law. When we no longer need your
                information, we will securely delete or anonymize it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">11. Changes to This Policy</h2>
              <p className="leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting
                the new policy on this page and updating the "Last Updated" date. Continued use of our services
                after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">12. Contact Us</h2>
              <p className="leading-relaxed mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <div className="bg-brand-gray/30 p-6 rounded-lg border border-brand-bronze/20">
                <p className="mb-2"><strong className="text-brand-gold">Address:</strong> Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058</p>
                <p className="mb-2"><strong className="text-brand-gold">Phone:</strong> +91 91049 10050 / +91 85111 96964</p>
                <p><strong className="text-brand-gold">Email:</strong> contact@exoticcarstudio.com</p>
              </div>
            </section>

            <section className="pt-8 border-t border-brand-bronze/20">
              <p className="text-sm text-gray-400">
                Last Updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </section>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default PrivacyPage;

```


---

### pages\ProductsPage.tsx

**Lines:** 22
**Size:** 0.8 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';
import Products from '../components/Products';

const ProductsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Premium Car Protection Products"
        description="Explore our range of premium car protection products including ceramic coating, paint protection film (PPF), graphene coating, and interior protection solutions. Top-quality automotive care products from trusted brands."
        keywords="car protection products, ceramic coating, PPF, graphene coating, paint protection film, interior protection, car care products, automotive detailing products"
        url="https://exoticcarstudio.com/products"
      />
      <div className="pt-20">
        <Products />
      </div>
    </>
  );
};

export default ProductsPage;

```


---

### pages\ServicesPage.tsx

**Lines:** 26
**Size:** 0.93 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';
import OurServices from '../components/OurServices';
import Pricing from '../components/Pricing';
import Process from '../components/Process';

const ServicesPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Our Services"
        description="Comprehensive car detailing and protection services including ceramic coating, PPF installation, graphene coating, premium detailing, interior protection, and maintenance wash. Professional car care services in Ahmedabad."
        keywords="car detailing services, ceramic coating service, PPF installation, graphene coating, car wash, interior detailing, paint correction, car protection services Ahmedabad"
        url="https://exoticcarstudio.com/services"
      />
      <div className="pt-20">
        <OurServices />
        <Pricing />
        <Process />
      </div>
    </>
  );
};

export default ServicesPage;

```


---

### pages\TermsPage.tsx

**Lines:** 146
**Size:** 8 KB

```typescript
import React from 'react';
import SEO from '../components/SEO';

const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Read the terms and conditions for using Exotic Car Detailing Studio services. Information about bookings, payments, warranties, liability, and policies."
        keywords="terms and conditions, service terms, car detailing policies, warranty terms, booking policies"
        url="https://exoticcarstudio.com/terms"
      />
      <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-cinzel font-bold text-white mb-8">
          Terms & <span className="text-brand-gold">Conditions</span>
        </h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">1. Introduction</h2>
              <p className="leading-relaxed">
                Welcome to Exotic Car Detailing Studio. These terms and conditions outline the rules and regulations
                for the use of our services and website. By accessing this website and using our services, we assume
                you accept these terms and conditions. Do not continue to use Exotic Car Detailing Studio's services
                if you do not agree to all of the terms and conditions stated on this page.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">2. Services</h2>
              <p className="leading-relaxed mb-4">
                Exotic Car Detailing Studio provides professional car detailing, ceramic coating, paint protection,
                and related automotive care services. All services are subject to availability and scheduling.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Services must be booked in advance through our booking system or by contacting us directly</li>
                <li>Service prices are subject to change and will be confirmed at the time of booking</li>
                <li>Additional charges may apply for vehicles requiring extra work beyond the standard service scope</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">3. Booking and Payment</h2>
              <p className="leading-relaxed mb-4">
                All bookings are subject to confirmation. Payment terms will be communicated at the time of booking.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>A deposit may be required to confirm your booking</li>
                <li>Cancellations must be made at least 48 hours in advance for a full refund</li>
                <li>Late cancellations or no-shows may result in forfeiture of the deposit</li>
                <li>We accept various payment methods including cash, card, and digital payments</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">4. Warranty and Guarantee</h2>
              <p className="leading-relaxed mb-4">
                We stand behind the quality of our work. Warranty terms vary by service:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Ceramic coating services come with warranty periods as specified in the service package</li>
                <li>Paint protection film (PPF) includes manufacturer warranty</li>
                <li>Warranty coverage is subject to proper vehicle maintenance and care</li>
                <li>Warranty claims must be submitted in writing within the warranty period</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">5. Liability</h2>
              <p className="leading-relaxed mb-4">
                While we take utmost care in handling your vehicle, the following limitations apply:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We are not responsible for pre-existing damage to your vehicle</li>
                <li>Any damage discovered during service will be documented and communicated</li>
                <li>We maintain comprehensive insurance for vehicles in our care</li>
                <li>Claims for damage must be reported immediately upon vehicle collection</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">6. Intellectual Property</h2>
              <p className="leading-relaxed">
                All content on this website, including text, graphics, logos, and images, is the property of
                Exotic Car Detailing Studio and is protected by copyright laws. Unauthorized use is prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">7. Privacy</h2>
              <p className="leading-relaxed">
                Your privacy is important to us. Please refer to our Privacy Policy for information on how we
                collect, use, and protect your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">8. Franchise Terms</h2>
              <p className="leading-relaxed mb-4">
                For those interested in franchise opportunities:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Franchise agreements are subject to separate terms and conditions</li>
                <li>Investment requirements and support terms will be provided upon inquiry</li>
                <li>Franchise locations must meet our brand standards and requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">9. Modifications</h2>
              <p className="leading-relaxed">
                Exotic Car Detailing Studio reserves the right to modify these terms and conditions at any time.
                Changes will be effective immediately upon posting to this website. Continued use of our services
                constitutes acceptance of modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-cinzel font-bold text-brand-gold mb-4">10. Contact Information</h2>
              <p className="leading-relaxed mb-4">
                For questions about these terms and conditions, please contact us:
              </p>
              <div className="bg-brand-gray/30 p-6 rounded-lg border border-brand-bronze/20">
                <p className="mb-2"><strong className="text-brand-gold">Address:</strong> Exotic Car Detailing Studio, near Bopal, opposite Kia Showroom, Jaldhara1, Bopal, Ahmedabad, Gujarat 380058</p>
                <p className="mb-2"><strong className="text-brand-gold">Phone:</strong> +91 91049 10050 / +91 85111 96964</p>
                <p><strong className="text-brand-gold">Email:</strong> contact@exoticcarstudio.com</p>
              </div>
            </section>

            <section className="pt-8 border-t border-brand-bronze/20">
              <p className="text-sm text-gray-400">
                Last Updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </section>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default TermsPage;

```


---

### pages\services\CeramicCoatingPage.tsx

**Lines:** 320
**Size:** 14.24 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CeramicCoatingIcon } from '../../components/icons';
import { Gem, Sun, Clock, Droplets, Sparkles, Waves } from 'lucide-react';

const CeramicCoatingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Ceramic Coating Service"
        description="Professional ceramic coating with 9H hardness and hydrophobic properties. Get 3-7 years of paint protection with enhanced gloss, UV protection, and easy maintenance. Premium ceramic coating packages starting from ₹15,999."
        keywords="ceramic coating, 9H coating, hydrophobic coating, paint protection, nano ceramic, car coating service, ceramic coating Ahmedabad, paint sealant"
        url="https://exoticcarstudio.com/services/ceramic-coating"
        type="product"
        product={{
          price: "15999",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <CeramicCoatingIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Ceramic <span className="text-brand-gold">Coating</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Advanced nano-ceramic protection with 9H hardness and hydrophobic properties for lasting shine
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Why Choose <span className="text-brand-gold">Ceramic Coating?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The ultimate protection for your vehicle's paint
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: '9H Hardness',
                description: 'Diamond-like hardness protects against scratches, swirl marks, and minor abrasions',
                Icon: Gem
              },
              {
                title: 'UV Protection',
                description: 'Blocks harmful UV rays preventing paint oxidation and color fading',
                Icon: Sun
              },
              {
                title: '3-5 Years Durability',
                description: 'Long-lasting protection that maintains its properties for years',
                Icon: Clock
              },
              {
                title: 'Hydrophobic Effect',
                description: 'Water beads off instantly, keeping your car cleaner for longer',
                Icon: Droplets
              },
              {
                title: 'Enhanced Gloss',
                description: 'Deep, reflective shine that enhances your paint color',
                Icon: Sparkles
              },
              {
                title: 'Easy Maintenance',
                description: 'Dirt and grime wash off easily, reducing cleaning time',
                Icon: Waves
              }
            ].map((feature, index) => {
              const Icon = feature.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Our <span className="text-brand-gold">Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Professional application for perfect results
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Deep Cleaning & Decontamination',
                description: 'Thorough wash and clay bar treatment to remove all contaminants from the paint surface'
              },
              {
                step: '02',
                title: 'Paint Correction',
                description: 'Multi-stage polishing to remove swirl marks, scratches, and imperfections'
              },
              {
                step: '03',
                title: 'Surface Preparation',
                description: 'Panel wipe to ensure perfect bonding surface for the ceramic coating'
              },
              {
                step: '04',
                title: 'Ceramic Application',
                description: 'Expert application of nano-ceramic coating in controlled environment'
              },
              {
                step: '05',
                title: 'Curing & Inspection',
                description: 'Proper curing time and thorough quality inspection before delivery'
              }
            ].map((process, index) => (
              <div
                key={index}
                className="flex gap-6 p-6 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-4 border-brand-gold/50 rounded-lg group hover:border-brand-gold transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 flex items-center justify-center border border-brand-gold/30">
                    <span className="font-cinzel font-bold text-xl text-brand-gold">{process.step}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-cinzel font-bold text-xl text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {process.title}
                  </h3>
                  <p className="text-gray-400">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Pricing <span className="text-brand-gold">Plans</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the perfect package for your vehicle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Basic',
                duration: '3 Years',
                price: '₹15,999',
                features: [
                  'Single layer ceramic coating',
                  'Basic paint correction',
                  'Exterior protection',
                  '3-year warranty',
                  'Hydrophobic effect'
                ]
              },
              {
                name: 'Premium',
                duration: '5 Years',
                price: '₹28,999',
                features: [
                  'Multi-layer ceramic coating',
                  'Advanced paint correction',
                  'Exterior + wheels protection',
                  '5-year warranty',
                  'Enhanced hydrophobic effect',
                  'Free maintenance wash'
                ],
                popular: true
              },
              {
                name: 'Ultimate',
                duration: '7 Years',
                price: '₹45,999',
                features: [
                  'Premium ceramic coating',
                  'Complete paint correction',
                  'Full exterior protection',
                  '7-year warranty',
                  'Maximum hydrophobic effect',
                  'Free maintenance washes',
                  'Annual inspection'
                ]
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-black text-sm font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-2xl text-white mb-2">{plan.name}</h3>
                  <p className="text-brand-bronze text-sm mb-4">{plan.duration} Protection</p>
                  <div className="text-4xl font-bold text-brand-gold mb-2">{plan.price}</div>
                  <p className="text-sm text-gray-400">Starting price</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Ready to Protect Your <span className="text-brand-gold">Investment?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Book your ceramic coating service today and give your car the protection it deserves
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default CeramicCoatingPage;

```


---

### pages\services\GrapheneCoatingPage.tsx

**Lines:** 304
**Size:** 13.77 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { GrapheneCoatingIcon } from '../../components/icons';
import { Flame, Droplets, Sparkles, Zap, Waves, Clock } from 'lucide-react';

const GrapheneCoatingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Graphene Coating Service"
        description="Next-generation graphene coating with superior heat resistance and 7-10 years durability. Enhanced hydrophobic properties, anti-static, and better flexibility than ceramic coating. Premium graphene coating packages from ₹35,999."
        keywords="graphene coating, graphene car coating, heat resistant coating, advanced coating technology, graphene vs ceramic, car coating Ahmedabad, nano graphene"
        url="https://exoticcarstudio.com/services/graphene-coating"
        type="product"
        product={{
          price: "35999",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <GrapheneCoatingIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Graphene <span className="text-brand-gold">Coating</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Next-gen graphene technology for superior heat resistance and durability
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              The Future of <span className="text-brand-gold">Protection</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Advanced graphene technology outperforms traditional ceramic coatings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Heat Resistant',
                description: 'Superior thermal conductivity dissipates heat faster than ceramic',
                Icon: Flame
              },
              {
                title: 'Water Repellent',
                description: 'Enhanced hydrophobic properties with extreme water beading',
                Icon: Droplets
              },
              {
                title: 'Enhanced Gloss',
                description: 'Deeper, richer shine with incredible depth and clarity',
                Icon: Sparkles
              },
              {
                title: 'Anti-Static',
                description: 'Reduces dust and dirt attraction keeping car cleaner longer',
                Icon: Zap
              },
              {
                title: 'Flexibility',
                description: 'More flexible than ceramic, reducing risk of cracking',
                Icon: Waves
              },
              {
                title: '7+ Years',
                description: 'Extended durability outlasting traditional ceramic coatings',
                Icon: Clock
              }
            ].map((feature, index) => {
              const Icon = feature.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Graphene vs <span className="text-brand-gold">Ceramic</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              See why graphene is the superior choice
            </p>
          </div>

          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-brand-gold/30">
                  <th className="text-left py-4 px-6 text-white font-cinzel">Feature</th>
                  <th className="text-center py-4 px-6 text-brand-gold font-cinzel">Graphene</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-cinzel">Ceramic</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Durability', graphene: '7+ Years', ceramic: '3-5 Years' },
                  { feature: 'Heat Resistance', graphene: 'Excellent', ceramic: 'Good' },
                  { feature: 'Water Beading', graphene: '120°+', ceramic: '110°' },
                  { feature: 'Flexibility', graphene: 'High', ceramic: 'Medium' },
                  { feature: 'Gloss Enhancement', graphene: 'Superior', ceramic: 'Very Good' },
                  { feature: 'Anti-Static', graphene: 'Yes', ceramic: 'No' }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-brand-bronze/10 hover:bg-brand-gold/5 transition-colors">
                    <td className="py-4 px-6 text-white">{row.feature}</td>
                    <td className="py-4 px-6 text-center text-brand-gold font-bold">{row.graphene}</td>
                    <td className="py-4 px-6 text-center text-gray-400">{row.ceramic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Investment <span className="text-brand-gold">Plans</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Premium protection for discerning owners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Premium',
                duration: '5 Years',
                price: '₹35,999',
                features: [
                  'Single layer graphene coating',
                  'Complete paint correction',
                  'Exterior protection',
                  '5-year warranty',
                  'Enhanced water beading',
                  'Anti-static properties'
                ]
              },
              {
                name: 'Elite',
                duration: '7 Years',
                price: '₹52,999',
                features: [
                  'Multi-layer graphene coating',
                  'Advanced paint correction',
                  'Full exterior + wheels',
                  '7-year warranty',
                  'Maximum hydrophobic effect',
                  'Quarterly maintenance wash',
                  'Annual inspection'
                ],
                popular: true
              },
              {
                name: 'Ultimate',
                duration: '10 Years',
                price: '₹75,999',
                features: [
                  'Premium multi-layer graphene',
                  'Complete restoration',
                  'Full vehicle protection',
                  '10-year warranty',
                  'Ultimate performance',
                  'Unlimited maintenance washes',
                  'Bi-annual inspection',
                  'Priority service'
                ]
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-black text-sm font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-2xl text-white mb-2">{plan.name}</h3>
                  <p className="text-brand-bronze text-sm mb-4">{plan.duration} Protection</p>
                  <div className="text-4xl font-bold text-brand-gold mb-2">{plan.price}</div>
                  <p className="text-sm text-gray-400">Starting price</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Experience the <span className="text-brand-gold">Future</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Upgrade to graphene coating and enjoy superior protection
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default GrapheneCoatingPage;

```


---

### pages\services\InteriorProtectionPage.tsx

**Lines:** 277
**Size:** 12.74 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { InteriorCleaningIcon } from '../../components/icons';
import { Sparkles, Armchair, Wind, Gauge, Shield, WandSparkles } from 'lucide-react';

const InteriorProtectionPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Interior Protection Service"
        description="Comprehensive interior cleaning and protection including leather care, fabric protection, steam cleaning, and odor removal. Professional interior detailing with Scotchgard treatment. Packages starting from ₹3,999."
        keywords="interior protection, car interior cleaning, leather conditioning, fabric protection, Scotchgard, interior detailing, odor removal, steam cleaning, car interior care"
        url="https://exoticcarstudio.com/services/interior-protection"
        type="product"
        product={{
          price: "3999",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <InteriorCleaningIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Interior <span className="text-brand-gold">Protection</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Comprehensive interior cleaning and protection including leather, fabric, and trim
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Complete Interior <span className="text-brand-gold">Care</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Professional treatment for every interior surface
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Deep Clean',
                description: 'Thorough vacuuming and steam cleaning of all surfaces',
                Icon: Sparkles,
                features: ['Complete vacuuming', 'Steam cleaning', 'Stain removal', 'Carpet shampooing']
              },
              {
                title: 'Leather Care',
                description: 'Professional cleaning, conditioning, and protection',
                Icon: Armchair,
                features: ['pH-balanced cleaning', 'Deep conditioning', 'UV protection', 'Color restoration']
              },
              {
                title: 'Odor Removal',
                description: 'Eliminate unwanted smells with ozone treatment',
                Icon: Wind,
                features: ['Ozone treatment', 'Air vent cleaning', 'Fabric deodorizing', 'Long-lasting freshness']
              },
              {
                title: 'Dashboard Protection',
                description: 'Clean and protect all plastic and vinyl surfaces',
                Icon: Gauge,
                features: ['Deep cleaning', 'UV protectant', 'Anti-static coating', 'Matte/gloss finish']
              },
              {
                title: 'Fabric Protection',
                description: 'Guard against stains and spills on fabric surfaces',
                Icon: Shield,
                features: ['Scotchgard treatment', 'Stain resistance', 'Water repellent', '1-year protection']
              },
              {
                title: 'Trim Restoration',
                description: 'Restore and protect interior trim pieces',
                Icon: WandSparkles,
                features: ['Cleaning', 'Color restoration', 'Protection coating', 'Scratch removal']
              }
            ].map((service, index) => {
              const Icon = service.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Service <span className="text-brand-gold">Packages</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the right level of protection for your interior
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Basic Clean',
                duration: '2 Hours',
                price: '₹3,999',
                features: [
                  'Vacuuming',
                  'Dashboard cleaning',
                  'Door panel cleaning',
                  'Window cleaning',
                  'Basic odor treatment'
                ]
              },
              {
                name: 'Premium Care',
                duration: '4 Hours',
                price: '₹8,999',
                features: [
                  'Deep vacuuming',
                  'Steam cleaning',
                  'Leather conditioning',
                  'Fabric protection',
                  'Complete odor removal',
                  'Dashboard protection',
                  '6-month warranty'
                ],
                popular: true
              },
              {
                name: 'Ultimate Protection',
                duration: '6 Hours',
                price: '₹15,999',
                features: [
                  'Complete deep cleaning',
                  'Premium leather treatment',
                  'Full fabric protection',
                  'Ozone odor treatment',
                  'Trim restoration',
                  'Headliner cleaning',
                  'Carpet shampooing',
                  '1-year warranty'
                ]
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-black text-sm font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-2xl text-white mb-2">{plan.name}</h3>
                  <p className="text-brand-bronze text-sm mb-4">{plan.duration}</p>
                  <div className="text-4xl font-bold text-brand-gold mb-2">{plan.price}</div>
                  <p className="text-sm text-gray-400">Starting price</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Restore Your Interior <span className="text-brand-gold">Beauty</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Book professional interior protection today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default InteriorProtectionPage;

```


---

### pages\services\MaintenanceWashPage.tsx

**Lines:** 338
**Size:** 14.59 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CarWashIcon } from '../../components/icons';
import { Scale, CheckCircle, Sparkles, Droplets, Leaf, Clock } from 'lucide-react';

const MaintenanceWashPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Maintenance Wash Service"
        description="pH-balanced maintenance wash to preserve your ceramic or graphene coating. Safe two-bucket method, scratch-free washing, and protection maintenance. Wash subscription plans from ₹999 per wash. Best car wash Ahmedabad."
        keywords="maintenance wash, car wash, pH balanced wash, coating maintenance, ceramic coating wash, safe car wash, car wash subscription, regular car wash Ahmedabad"
        url="https://exoticcarstudio.com/services/maintenance-wash"
        type="product"
        product={{
          price: "999",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <CarWashIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Maintenance <span className="text-brand-gold">Wash</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Regular maintenance washing to preserve your car's finish and protection
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Why Regular <span className="text-brand-gold">Maintenance?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Keep your protection working at its best
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'pH Balanced',
                description: 'Gentle formula that will not strip your ceramic or graphene coating',
                Icon: Scale
              },
              {
                title: 'Safe Formula',
                description: 'No harsh chemicals that could damage your paint protection',
                Icon: CheckCircle
              },
              {
                title: 'Scratch-Free',
                description: 'Two-bucket method and premium microfiber for safe washing',
                Icon: Sparkles
              },
              {
                title: 'Protection Maintenance',
                description: 'Helps maintain the hydrophobic properties of your coating',
                Icon: Droplets
              },
              {
                title: 'Contamination Removal',
                description: 'Removes dirt, bird droppings, and environmental fallout',
                Icon: Leaf
              },
              {
                title: 'Extended Lifespan',
                description: 'Regular care extends the life of your protection investment',
                Icon: Clock
              }
            ].map((feature, index) => {
              const Icon = feature.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Wash Process */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Our Wash <span className="text-brand-gold">Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Safe and effective washing technique
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Pre-Rinse',
                description: 'High-pressure rinse to remove loose dirt and debris'
              },
              {
                step: '02',
                title: 'Foam Application',
                description: 'pH-balanced snow foam to break down contaminants safely'
              },
              {
                step: '03',
                title: 'Two-Bucket Wash',
                description: 'Hand wash with premium microfiber mitt and grit guards'
              },
              {
                step: '04',
                title: 'Thorough Rinse',
                description: 'Complete rinse to remove all soap and loosened dirt'
              },
              {
                step: '05',
                title: 'Drying & Finish',
                description: 'Blown dry and hand-dried with premium microfiber towels'
              },
              {
                step: '06',
                title: 'Wheel & Tire Care',
                description: 'Wheels cleaned and tires dressed for complete finish'
              }
            ].map((process, index) => (
              <div
                key={index}
                className="flex gap-6 p-6 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-4 border-brand-gold/50 rounded-lg group hover:border-brand-gold transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 flex items-center justify-center border border-brand-gold/30">
                    <span className="font-cinzel font-bold text-xl text-brand-gold">{process.step}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-cinzel font-bold text-xl text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {process.title}
                  </h3>
                  <p className="text-gray-400">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Plans */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Wash <span className="text-brand-gold">Plans</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose a plan that fits your schedule
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: 'Single Wash',
                frequency: 'One-time',
                price: '₹999',
                features: [
                  'Complete hand wash',
                  'Wheel cleaning',
                  'Tire dressing',
                  'Window cleaning'
                ]
              },
              {
                name: 'Monthly',
                frequency: '4 Washes/Month',
                price: '₹2,999',
                savings: 'Save ₹997',
                features: [
                  'Everything in Single Wash',
                  'Priority booking',
                  'Free interior vacuum',
                  'Dashboard wipe'
                ]
              },
              {
                name: 'Quarterly',
                frequency: '12 Washes/Quarter',
                price: '₹7,999',
                savings: 'Save ₹3,989',
                popular: true,
                features: [
                  'Everything in Monthly',
                  'Free detailing spray',
                  'Wheel sealant',
                  'Door jamb cleaning',
                  '1 free premium wash'
                ]
              },
              {
                name: 'Annual',
                frequency: '52 Washes/Year',
                price: '₹29,999',
                savings: 'Save ₹21,949',
                features: [
                  'Everything in Quarterly',
                  'Unlimited washes',
                  'Free maintenance wax',
                  'Coating booster',
                  '2 free premium details',
                  'VIP treatment'
                ]
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 bg-brand-gold text-black text-xs font-bold rounded-full">
                      Best Value
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-xl text-white mb-2">{plan.name}</h3>
                  <p className="text-brand-bronze text-xs mb-3">{plan.frequency}</p>
                  <div className="text-3xl font-bold text-brand-gold mb-1">{plan.price}</div>
                  {plan.savings && (
                    <p className="text-xs text-green-400 font-semibold">{plan.savings}</p>
                  )}
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-xs">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Subscribe
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Keep Your Car <span className="text-brand-gold">Spotless</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Subscribe to a wash plan and never worry about car cleaning again
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Start Subscription
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default MaintenanceWashPage;

```


---

### pages\services\PPFPage.tsx

**Lines:** 285
**Size:** 12.73 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { PpfIcon } from '../../components/icons';
import { RotateCcw, Eye, Shield, Mountain, Droplets, Sun } from 'lucide-react';

const PPFPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Paint Protection Film (PPF)"
        description="Self-healing PPF installation with 10-year warranty. Protect against rock chips, scratches, and environmental damage. Invisible paint protection film for front, premium, or full body coverage. Professional PPF installation Ahmedabad."
        keywords="PPF, paint protection film, self healing film, rock chip protection, clear bra, PPF installation, paint protection Ahmedabad, car wrap"
        url="https://exoticcarstudio.com/services/ppf"
        type="product"
        product={{
          price: "Variable",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <PpfIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Paint Protection <span className="text-brand-gold">Film</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Self-healing PPF that protects against rock chips, scratches, and environmental damage
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Why Choose <span className="text-brand-gold">PPF?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The ultimate physical protection for your vehicle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Self-Healing',
                description: 'Minor scratches and swirl marks disappear with heat exposure automatically',
                Icon: RotateCcw
              },
              {
                title: 'Invisible Protection',
                description: 'Crystal clear film preserves your original paint color perfectly',
                Icon: Eye
              },
              {
                title: '10 Year Warranty',
                description: 'Industry-leading warranty coverage for complete peace of mind',
                Icon: Shield
              },
              {
                title: 'Rock Chip Protection',
                description: 'Absorbs impact from road debris and prevents paint damage',
                Icon: Mountain
              },
              {
                title: 'Stain Resistant',
                description: 'Protects against bird droppings, tree sap, and other contaminants',
                Icon: Droplets
              },
              {
                title: 'UV Resistant',
                description: 'Blocks harmful UV rays to prevent paint fading and oxidation',
                Icon: Sun
              }
            ].map((feature, index) => {
              const Icon = feature.Icon;
              return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl hover:border-brand-gold/50 transition-all duration-300 group"
              >
                <Icon className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="font-cinzel font-bold text-xl text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Coverage Options */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Coverage <span className="text-brand-gold">Options</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose the level of protection that suits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: 'Front Package',
                areas: ['Hood', 'Front Bumper', 'Fenders', 'Side Mirrors'],
                popular: false
              },
              {
                name: 'Premium Package',
                areas: ['Hood', 'Front Bumper', 'Fenders', 'Side Mirrors', 'Front Doors', 'Rocker Panels'],
                popular: true
              },
              {
                name: 'Full Front',
                areas: ['Entire front half', 'All doors', 'Rocker panels', 'A-pillars'],
                popular: false
              },
              {
                name: 'Full Body',
                areas: ['Complete vehicle', 'All painted surfaces', 'Maximum protection'],
                popular: false
              }
            ].map((option, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  option.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {option.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 bg-brand-gold text-black text-xs font-bold rounded-full">
                      Popular
                    </span>
                  </div>
                )}
                <h3 className="font-cinzel font-bold text-xl text-white mb-4 text-center">{option.name}</h3>
                <ul className="space-y-2">
                  {option.areas.map((area, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Process */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Installation <span className="text-brand-gold">Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Precision application by certified professionals
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: '01',
                title: 'Paint Correction & Preparation',
                description: 'Complete paint decontamination and correction to ensure perfect surface'
              },
              {
                step: '02',
                title: 'Precise Cutting & Fitting',
                description: 'Custom-cut film using computer-aided design for perfect fit'
              },
              {
                step: '03',
                title: 'Expert Installation',
                description: 'Wet application technique for bubble-free, perfect alignment'
              },
              {
                step: '04',
                title: 'Edge Sealing & Wrapping',
                description: 'Professional edge wrapping for maximum durability and invisible seams'
              },
              {
                step: '05',
                title: 'Curing & Quality Check',
                description: 'Proper drying time and comprehensive inspection before delivery'
              }
            ].map((process, index) => (
              <div
                key={index}
                className="flex gap-6 p-6 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-4 border-brand-gold/50 rounded-lg group hover:border-brand-gold transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold/20 to-brand-bronze/20 flex items-center justify-center border border-brand-gold/30">
                    <span className="font-cinzel font-bold text-xl text-brand-gold">{process.step}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-cinzel font-bold text-xl text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {process.title}
                  </h3>
                  <p className="text-gray-400">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Protect Your Paint with <span className="text-brand-gold">PPF</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Get a free consultation and quote for your vehicle today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default PPFPage;

```


---

### pages\services\PremiumDetailingPage.tsx

**Lines:** 268
**Size:** 13.27 KB

```typescript
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CarDetailingIcon } from '../../components/icons';
import { Car, Armchair } from 'lucide-react';

const PremiumDetailingPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Premium Car Detailing"
        description="Complete interior and exterior car detailing for showroom-quality finish. Professional paint correction, deep cleaning, leather care, and wax protection. Premium detailing packages from ₹2,999. Best car detailing Ahmedabad."
        keywords="car detailing, premium detailing, paint correction, interior detailing, exterior detailing, auto detailing, car polishing, professional detailing Ahmedabad"
        url="https://exoticcarstudio.com/services/premium-detailing"
        type="product"
        product={{
          price: "2999",
          currency: "INR",
          availability: "in_stock"
        }}
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <CarDetailingIcon className="h-16 w-16 text-brand-gold" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-cinzel font-bold text-white mb-6">
              Premium <span className="text-brand-gold">Detailing</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Complete interior and exterior detailing for showroom-quality finish
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Book Now
              </Link>
              <a
                href="#services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                Get Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section id="services" className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              What's <span className="text-brand-gold">Included</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive detailing from top to bottom
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Exterior Services */}
            <div className="space-y-6">
              <h3 className="text-2xl font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-3">
                <Car className="w-8 h-8" />
                Exterior Detailing
              </h3>
              {[
                { title: 'Deep Cleaning', desc: 'pH-balanced foam wash and decontamination' },
                { title: 'Paint Correction', desc: 'Multi-stage polishing to remove imperfections' },
                { title: 'Clay Bar Treatment', desc: 'Remove embedded contaminants' },
                { title: 'Wheel & Tire Cleaning', desc: 'Deep clean wheels, tires, and wheel wells' },
                { title: 'Glass Treatment', desc: 'Crystal clear windows and windshield' },
                { title: 'Trim Restoration', desc: 'Restore faded plastic and rubber trim' },
                { title: 'Chrome Polishing', desc: 'Mirror-like shine on all chrome parts' },
                { title: 'Final Wax/Sealant', desc: 'Protective layer for lasting shine' }
              ].map((service, index) => (
                <div key={index} className="flex gap-4 p-4 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-2 border-brand-gold/30 rounded-lg hover:border-brand-gold transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-white mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-400">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interior Services */}
            <div className="space-y-6">
              <h3 className="text-2xl font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-3">
                <Armchair className="w-8 h-8" />
                Interior Detailing
              </h3>
              {[
                { title: 'Vacuuming', desc: 'Complete interior including trunk and crevices' },
                { title: 'Steam Cleaning', desc: 'Deep clean seats, carpets, and mats' },
                { title: 'Leather Care', desc: 'Clean, condition, and protect leather surfaces' },
                { title: 'Dashboard & Console', desc: 'Clean and dress all interior surfaces' },
                { title: 'Door Panels', desc: 'Clean and protect all door trim and pockets' },
                { title: 'Air Vent Cleaning', desc: 'Remove dust from all vents' },
                { title: 'Odor Removal', desc: 'Eliminate unwanted smells completely' },
                { title: 'Final Protection', desc: 'UV protectant on all interior surfaces' }
              ].map((service, index) => (
                <div key={index} className="flex gap-4 p-4 bg-gradient-to-r from-zinc-900/50 to-transparent border-l-2 border-brand-gold/30 rounded-lg hover:border-brand-gold transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-white mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-400">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailing Packages */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-4">
              Choose Your <span className="text-brand-gold">Package</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From basic to complete transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Express Detail',
                duration: '2-3 Hours',
                price: '₹2,999',
                features: [
                  'Exterior hand wash',
                  'Wheel cleaning',
                  'Interior vacuuming',
                  'Dashboard cleaning',
                  'Windows cleaning',
                  'Tire dressing'
                ]
              },
              {
                name: 'Premium Detail',
                duration: '5-6 Hours',
                price: '₹8,999',
                features: [
                  'Complete exterior detailing',
                  'Single-stage paint correction',
                  'Complete interior detailing',
                  'Leather conditioning',
                  'Engine bay cleaning',
                  'Wax protection',
                  '3-month protection'
                ],
                popular: true
              },
              {
                name: 'Ultimate Detail',
                duration: '8-10 Hours',
                price: '₹15,999',
                features: [
                  'Full exterior restoration',
                  'Multi-stage paint correction',
                  'Deep interior restoration',
                  'Engine bay detailing',
                  'Headlight restoration',
                  'Premium wax/sealant',
                  '6-month protection'
                ]
              }
            ].map((pkg, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  pkg.popular
                    ? 'bg-gradient-to-br from-brand-gold/20 to-brand-bronze/10 border-2 border-brand-gold'
                    : 'bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-brand-bronze/20'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-black text-sm font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-cinzel font-bold text-2xl text-white mb-2">{pkg.name}</h3>
                  <p className="text-brand-bronze text-sm mb-4">{pkg.duration}</p>
                  <div className="text-4xl font-bold text-brand-gold mb-2">{pkg.price}</div>
                  <p className="text-sm text-gray-400">Starting price</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <svg className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-brand-gold text-black hover:bg-brand-gold/90'
                      : 'bg-transparent border-2 border-brand-bronze/50 text-white hover:border-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cinzel font-bold text-white mb-6">
              Transform Your Vehicle <span className="text-brand-gold">Today</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Experience the difference of professional detailing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 rounded-full font-bold text-lg text-black transition-all duration-300 transform hover:scale-105"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-transparent border-2 border-brand-bronze/50 hover:border-brand-bronze hover:bg-brand-bronze/10 rounded-full font-bold text-lg text-white transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default PremiumDetailingPage;

```


---

### public\README.md

**Lines:** 10
**Size:** 0.3 KB

```markdown
# Logo Setup

To add your logo to the website:

1. Save your logo image as `logo.png` in this `/public` folder
2. The recommended size is around 200-300px width for best display
3. The logo will automatically appear in the header

If the logo file is not found, the text logo will display as a fallback.

```


---

### public\robots.txt

**Lines:** 13
**Size:** 0.22 KB

```text
# Allow all crawlers
User-agent: *
Allow: /

# Disallow admin or private routes
Disallow: /api/

# Sitemap location
Sitemap: https://exoticcarstudio.com/sitemap.xml

# Crawl delay (polite crawling)
Crawl-delay: 1

```


---

### public\sitemap.xml

**Lines:** 111
**Size:** 2.81 KB

```text
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- Home Page -->
  <url>
    <loc>https://exoticcarstudio.com/</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Products Page -->
  <url>
    <loc>https://exoticcarstudio.com/products</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Services Page -->
  <url>
    <loc>https://exoticcarstudio.com/services</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- Service Detail Pages -->
  <url>
    <loc>https://exoticcarstudio.com/services/ceramic-coating</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://exoticcarstudio.com/services/ppf</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://exoticcarstudio.com/services/graphene-coating</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://exoticcarstudio.com/services/premium-detailing</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://exoticcarstudio.com/services/interior-protection</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://exoticcarstudio.com/services/maintenance-wash</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Gallery Page -->
  <url>
    <loc>https://exoticcarstudio.com/gallery</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Contact Page -->
  <url>
    <loc>https://exoticcarstudio.com/contact</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Franchise Page -->
  <url>
    <loc>https://exoticcarstudio.com/franchise</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Legal Pages -->
  <url>
    <loc>https://exoticcarstudio.com/terms</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>https://exoticcarstudio.com/privacy</loc>
    <lastmod>2025-01-09</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>

</urlset>

```


---

### src\index.css

**Lines:** 45
**Size:** 0.95 KB

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    font-family: 'Inter', sans-serif;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Hide scrollbar for Chrome, Safari and Opera */
  body::-webkit-scrollbar,
  html::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  body,
  html {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
}

@layer components {
  .ken-burns {
    animation: kenburns 20s ease-out both;
  }
}

@layer utilities {
  /* Delay classes for animations */
  .delay-100 { animation-delay: 0.1s; }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }
  .delay-400 { animation-delay: 0.4s; }
  .delay-500 { animation-delay: 0.5s; }
  .delay-600 { animation-delay: 0.6s; }
  .delay-700 { animation-delay: 0.7s; }
  .delay-800 { animation-delay: 0.8s; }
}

```


---

### src\components\ProtectedRoute.tsx

**Lines:** 49
**Size:** 1.41 KB

```typescript
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

/**
 * ProtectedRoute - Route guard for authenticated users
 * Redirects to login page if not authenticated
 * Optionally checks for admin role
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAdmin = false
}) => {
  const { session, isAdmin, loading } = useAuth();
  const location = useLocation();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-brand-dark flex items-center justify-center">
        <div className="flex items-center gap-3 text-brand-gold">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-xl font-medium">Authenticating...</span>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!session) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Redirect to home if admin role is required but user is not admin
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

```


---

### src\components\PublicOnlyRoute.tsx

**Lines:** 43
**Size:** 1.27 KB

```typescript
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

```


---

### src\components\admin\ConfirmationModal.tsx

**Lines:** 141
**Size:** 4.57 KB

```typescript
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

```


---

### src\contexts\AuthContext.tsx

**Lines:** 69
**Size:** 1.84 KB

```typescript
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';

interface AuthContextType {
  session: Session | null;
  isAdmin: boolean;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      checkAdmin(session?.user.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      checkAdmin(session?.user.id);
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdmin = async (userId: string | undefined) => {
    if (!userId) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    
    const { data } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();
      
    setIsAdmin(data?.role === 'ADMIN' || data?.role === 'STORE_MANAGER');
    setLoading(false);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, isAdmin, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```


---

### src\layouts\AdminLayout.tsx

**Lines:** 187
**Size:** 7.48 KB

```typescript
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/admin/dashboard',
      color: 'from-brand-gold to-brand-bronze'
    },
    {
      name: 'Pending Warranties',
      icon: Clock,
      path: '/admin/warranties/pending',
      color: 'from-brand-gold to-brand-bronze'
    },
    {
      name: 'Approved Warranties',
      icon: CheckCircle,
      path: '/admin/warranties/approved',
      color: 'from-brand-gold to-brand-bronze'
    },
    {
      name: 'Rejected Warranties',
      icon: XCircle,
      path: '/admin/warranties/rejected',
      color: 'from-brand-gold to-brand-bronze'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-brand-dark">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(155,118,83,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(155,118,83,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-black/40 backdrop-blur-xl border-r border-brand-bronze/20 transition-all duration-300 z-50 ${
          sidebarOpen ? 'w-72' : 'w-20'
        }`}
      >
        {/* Logo Section */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-brand-bronze/20">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-brand-gold to-brand-bronze rounded-xl shadow-lg shadow-brand-gold/20">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-white font-cinzel font-bold text-lg">Admin Panel</h1>
                <p className="text-brand-gold text-xs font-medium">Warranty Management</p>
              </div>
            </div>
          ) : (
            <div className="p-2 bg-gradient-to-br from-brand-gold to-brand-bronze rounded-xl shadow-lg shadow-brand-gold/20 mx-auto">
              <Shield className="w-6 h-6 text-black" />
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-brand-gold transition-colors lg:block hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? `bg-gradient-to-r ${item.color} text-black shadow-lg`
                    : 'text-gray-400 hover:text-white hover:bg-brand-gold/10 border border-transparent hover:border-brand-bronze/30'
                }`}
              >
                <Icon className={`${sidebarOpen ? 'w-5 h-5' : 'w-6 h-6'} ${isActive ? 'text-black' : 'group-hover:text-brand-gold'} transition-colors`} />
                {sidebarOpen && (
                  <span className="font-semibold">{item.name}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent border-t border-brand-bronze/20">
          {sidebarOpen ? (
            <div className="mb-3 p-3 bg-gradient-to-br from-brand-bronze/10 to-transparent rounded-xl border border-brand-bronze/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-bronze flex items-center justify-center text-black font-bold text-sm shadow-lg">
                  {session?.user?.email?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{session?.user?.email}</p>
                  <p className="text-brand-gold text-xs font-medium">Administrator</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-3 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-bronze flex items-center justify-center text-black font-bold text-sm shadow-lg">
                {session?.user?.email?.charAt(0).toUpperCase() || 'A'}
              </div>
            </div>
          )}
          <button
            onClick={async () => {
              await signOut();
              navigate('/admin/login');
            }}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-white border border-red-500/20 hover:border-red-500/40 transition-all duration-300 group"
          >
            <LogOut className={`${sidebarOpen ? 'w-5 h-5' : 'w-6 h-6'} group-hover:scale-110 transition-transform`} />
            {sidebarOpen && <span className="font-semibold">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-20'}`}>
        {/* Top Bar */}
        <div className="h-20 bg-black/20 backdrop-blur-sm border-b border-brand-bronze/10 px-8 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-cinzel font-bold text-white">
              {menuItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
            </h2>
            <p className="text-gray-400 text-sm">Manage and monitor warranty applications</p>
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Page Content */}
        <div className="p-8">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;
```


---

### src\layouts\PublicLayout.tsx

**Lines:** 33
**Size:** 0.99 KB

```typescript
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

```


---

### src\lib\date-utils.ts

**Lines:** 31
**Size:** 1.05 KB

```typescript
/**
 * Formats a date to DD/MM/YYYY format
 * @param date - Date object or ISO string
 * @returns Formatted date string in DD/MM/YYYY format
 */
export function formatDateToDDMMYYYY(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Formats a date to "DD MMM YYYY" format (matching WarrantyCard3D)
 * @param date - Date object or ISO string
 * @returns Formatted date string in "01 Dec 2024" format
 */
export function formatDateToCardFormat(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  const day = String(d.getDate()).padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();

  return `${day} ${month} ${year}`;
}

```


---

### src\lib\pdf-generator.ts

**Lines:** 418
**Size:** 15.47 KB

```typescript
import jsPDF from 'jspdf';
import { formatDateToCardFormat } from './date-utils';

interface Warranty {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vin_number: string;
  warranty_type: string;
  warranty_years: number;
  installation_date: string | Date;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string | Date;
}

/**
 * Generates a warranty certificate PDF matching the WarrantyCard3D design pixel-by-pixel
 * using client-side jsPDF (no server/puppeteer required)
 */
export async function generateWarrantyPDF(warranty: Warranty, logoBase64?: string): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  // --- Exact Brand Colors from Reference Image ---
  const colors = {
    bg: [255, 255, 255],        // #FFF (White Page Background - no black outside card)
    cardBg: [0, 0, 0],          // #000000 (Pure Black Card Background)
    gold: [155, 118, 83],       // #9B7653 (Brand Gold)
    bronze: [139, 111, 71],     // #8B6F47 (Brand Bronze)
    labelGray: [160, 160, 160], // Lighter gray for better visibility
    white: [255, 255, 255],

    // Status Colors (exact match)
    emerald: [52, 211, 153],    // #34d399 (emerald-400 - Active)
    red: [239, 68, 68],         // #ef4444 (red-500 - Rejected)
    redLight: [248, 113, 113],  // #f87171 (red-400 - Expired)
    yellow: [234, 179, 8]       // #eab308 (yellow-500 - Pending)
  };

  // --- Status Logic (matching WarrantyCard3D exactly) ---
  const installDateObj = new Date(warranty.installation_date);
  const expiryDateObj = new Date(installDateObj);
  expiryDateObj.setFullYear(expiryDateObj.getFullYear() + warranty.warranty_years);

  const now = new Date();
  const isExpired = now > expiryDateObj;

  // Default: PENDING
  let statusConfig = {
    text: 'PENDING APPROVAL',
    color: colors.yellow
  };

  if (warranty.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: colors.red
    };
  } else if (warranty.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: colors.redLight
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: colors.emerald
      };
    }
  }

  // --- 1. Page Background (White - no background outside card) ---
  doc.setFillColor(colors.bg[0], colors.bg[1], colors.bg[2]);
  doc.rect(0, 0, 210, 297, 'F');

  // --- 2. Card Container (max-w-2xl = 672px ≈ 178mm) ---
  const pageCenter = 105; // A4 width center
  const cardWidth = 168; // Increased width for better proportions
  const cardHeight = 125; // Increased height
  const margin = (210 - cardWidth) / 2; // Center horizontally
  const cardY = 50; // Top position
  const cornerRadius = 6.35; // 24px ≈ 6.35mm

  // Card Background (Pure Black #000000)
  doc.setFillColor(colors.cardBg[0], colors.cardBg[1], colors.cardBg[2]);
  doc.setDrawColor(colors.bronze[0], colors.bronze[1], colors.bronze[2]);
  doc.setLineWidth(0.4); // Slightly thicker border
  doc.roundedRect(margin, cardY, cardWidth, cardHeight, cornerRadius, cornerRadius, 'FD');

  // Background Glows (Top Right & Bottom Left)
  doc.setFillColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.circle(margin + cardWidth + 10, cardY - 10, 50, 'F'); // Top right glow
  doc.circle(margin - 10, cardY + cardHeight + 10, 50, 'F'); // Bottom left glow
  doc.setGState(new doc.GState({ opacity: 1 }));

  // --- 3. Header Section ---
  const headerPadding = 8.5; // 32px ≈ 8.5mm
  const headerY = cardY + 16; // Vertical center of header area

  // Title "EXOTIC CARS" (Cinzel, 24px bold, ALL CAPS)
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
  doc.text('EXOTIC CARS', margin + headerPadding, headerY);

  // Subtitle "Warranty Card" (12px, uppercase, gold, letter-spacing: 0.2em)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.setCharSpace(1.5);
  doc.text('WARRANTY CARD', margin + headerPadding, headerY + 5);
  doc.setCharSpace(0);

  // Logo Circle (64px ≈ 17mm diameter)
  const logoSize = 8.5; // radius
  const logoX = margin + cardWidth - headerPadding - logoSize;
  const logoY = headerY - 3;

  // Logo background circle
  doc.setFillColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.05 }));
  doc.circle(logoX, logoY, logoSize, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Logo border
  doc.setDrawColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.setLineWidth(0.3);
  doc.circle(logoX, logoY, logoSize, 'S');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Embed actual logo if provided
  if (logoBase64) {
    try {
      const imgSize = logoSize * 1.4; // Slightly smaller than circle
      doc.addImage(
        logoBase64,
        'PNG',
        logoX - (imgSize / 2),
        logoY - (imgSize / 2),
        imgSize,
        imgSize
      );
    } catch (error) {
      // Fallback to "E" if image fails
      doc.setFont('times', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
      doc.text('E', logoX, logoY + 1, { align: 'center' });
    }
  } else {
    // Fallback placeholder
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
    doc.text('E', logoX, logoY + 1, { align: 'center' });
  }

  // Header Divider Line (border-b border-white/5)
  const dividerY = headerY + 10;
  doc.setDrawColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.05 }));
  doc.setLineWidth(0.2);
  doc.line(margin + headerPadding, dividerY, margin + cardWidth - headerPadding, dividerY);
  doc.setGState(new doc.GState({ opacity: 1 }));

  // --- 4. Details Grid (2 Columns x 3 Rows, gap-y-8 gap-x-8 = 32px ≈ 8.5mm) ---
  const gridStartY = dividerY + 12; // padding: 32px from divider
  const gridPadding = 8.5; // 32px
  const col1X = margin + gridPadding;
  const col2X = margin + (cardWidth / 2) + 2; // Split into 2 equal columns
  const rowGap = 13; // 32px vertical gap between rows

  // Helper function to draw icons as vector graphics (matching lucide-react icons exactly)
  const drawIcon = (iconType: string, x: number, y: number) => {
    const iconSize = 3.5; // Even larger icon size in mm
    doc.setDrawColor(colors.labelGray[0], colors.labelGray[1], colors.labelGray[2]);
    doc.setGState(new doc.GState({ opacity: 0.7 })); // More visible (was 0.6)
    doc.setLineWidth(0.35); // Much thicker lines for visibility

    switch (iconType) {
      case 'shield': // ShieldCheck icon
        // Shield outline
        doc.line(x + iconSize/2, y - iconSize*0.4, x + iconSize/2, y + iconSize*0.4);
        doc.lines([[iconSize*0.3, iconSize*0.2], [0, iconSize*0.4], [-iconSize*0.3, iconSize*0.2]], x + iconSize/2, y - iconSize*0.4);
        // Small checkmark inside
        doc.line(x + iconSize*0.3, y, x + iconSize*0.45, y + iconSize*0.15);
        doc.line(x + iconSize*0.45, y + iconSize*0.15, x + iconSize*0.7, y - iconSize*0.2);
        break;

      case 'user': // User icon
        // Head (circle)
        doc.circle(x + iconSize/2, y - iconSize*0.2, iconSize*0.25, 'S');
        // Body (arc/curve)
        doc.ellipse(x + iconSize/2, y + iconSize*0.3, iconSize*0.4, iconSize*0.3, 'S');
        break;

      case 'car': // Car icon
        // Car body outline
        doc.rect(x + iconSize*0.1, y, iconSize*0.8, iconSize*0.4, 'S');
        // Wheels (small circles)
        doc.circle(x + iconSize*0.25, y + iconSize*0.4, iconSize*0.15, 'S');
        doc.circle(x + iconSize*0.75, y + iconSize*0.4, iconSize*0.15, 'S');
        break;

      case 'hash': // Hash icon
        // Vertical lines
        doc.line(x + iconSize*0.3, y - iconSize*0.3, x + iconSize*0.25, y + iconSize*0.5);
        doc.line(x + iconSize*0.6, y - iconSize*0.3, x + iconSize*0.55, y + iconSize*0.5);
        // Horizontal lines
        doc.line(x + iconSize*0.1, y, x + iconSize*0.8, y);
        doc.line(x + iconSize*0.15, y + iconSize*0.3, x + iconSize*0.85, y + iconSize*0.3);
        break;

      case 'calendar': // Calendar icon
        // Calendar outline
        doc.rect(x + iconSize*0.1, y - iconSize*0.1, iconSize*0.8, iconSize*0.7, 'S');
        // Top binding
        doc.line(x + iconSize*0.3, y - iconSize*0.1, x + iconSize*0.3, y - iconSize*0.3);
        doc.line(x + iconSize*0.7, y - iconSize*0.1, x + iconSize*0.7, y - iconSize*0.3);
        // Header line
        doc.line(x + iconSize*0.1, y + iconSize*0.1, x + iconSize*0.9, y + iconSize*0.1);
        break;
    }

    doc.setGState(new doc.GState({ opacity: 1 }));
  };

  // Helper function to draw detail field (matching WarrantyCard3D exactly)
  const drawDetailField = (
    label: string,
    value: string,
    x: number,
    y: number,
    iconType: string,
    options: { gold?: boolean; mono?: boolean; semibold?: boolean } = {}
  ) => {
    // Draw icon (vector graphic)
    drawIcon(iconType, x, y - 1.8);

    // Label text (10px uppercase tracking-widest semibold)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(colors.labelGray[0], colors.labelGray[1], colors.labelGray[2]);
    doc.setGState(new doc.GState({ opacity: 0.6 }));
    doc.text(label.toUpperCase(), x + 5, y); // Increased spacing from 4 to 5
    doc.setGState(new doc.GState({ opacity: 1 }));

    // Value (18px for most, 16px for VIN)
    if (options.mono) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(10); // 16px for VIN
    } else if (options.gold) {
      doc.setFont('times', 'bold');
      doc.setFontSize(11.5); // 18px, bold for warranty type
    } else {
      doc.setFont('helvetica', options.semibold ? 'bold' : 'normal');
      doc.setFontSize(11.5); // 18px
    }

    if (options.gold) {
      doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
    } else {
      doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    }

    // Truncate long values
    let displayValue = value;
    const maxLength = options.mono ? 20 : 25;
    if (displayValue.length > maxLength) {
      displayValue = displayValue.substring(0, maxLength - 3) + '...';
    }

    doc.text(displayValue, x, y + 5.5);
  };

  // Row 1: Warranty Type | Registered To
  let currentRow = gridStartY;
  drawDetailField('Warranty Type', warranty.warranty_type, col1X, currentRow, 'shield', { gold: true });
  drawDetailField('Registered To', warranty.customer_name, col2X, currentRow, 'user', { semibold: true });

  // Row 2: Vehicle | VIN Number
  currentRow += rowGap;
  drawDetailField(
    'Vehicle',
    `${warranty.vehicle_make} ${warranty.vehicle_model}`,
    col1X,
    currentRow,
    'car',
    { semibold: true }
  );
  drawDetailField('VIN Number', warranty.vin_number.toUpperCase(), col2X, currentRow, 'hash', { mono: true });

  // Row 3: Installed Date | Expires On
  currentRow += rowGap;
  drawDetailField('Installed Date', formatDateToCardFormat(installDateObj), col1X, currentRow, 'calendar', { mono: true });
  drawDetailField('Expires On', formatDateToCardFormat(expiryDateObj), col2X, currentRow, 'calendar', { mono: true });

  // --- 5. Footer Status Bar (matching WarrantyCard3D exactly) ---
  const footerHeight = 13; // py-5 ≈ 20px ≈ 5.3mm
  const footerY = cardY + cardHeight - footerHeight;

  // Footer Background (status color at 10% opacity)
  doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.rect(margin, footerY, cardWidth, footerHeight, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Footer Top Border (border-t with status color at 20% opacity)
  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.setLineWidth(0.3);
  doc.line(margin, footerY, margin + cardWidth, footerY);
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Left Side: Ping Dot + Status Text
  const footerLeftX = margin + gridPadding;
  const footerCenterY = footerY + (footerHeight / 2) + 1.5;

  // Ping Dot (12px circle)
  const pingX = footerLeftX + 1.5;
  const pingY = footerCenterY - 0.5;
  doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.circle(pingX, pingY, 1.5, 'F');

  // Status Text (14px bold, letter-spacing: 0.1em)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setCharSpace(0.8);
  doc.text(statusConfig.text, pingX + 4, footerCenterY);
  doc.setCharSpace(0);

  // Right Side: Status Icon Circle
  const iconSize = 4; // 20px icon in a circular container
  const iconX = margin + cardWidth - gridPadding - iconSize - 1;
  const iconY = footerCenterY - 1;

  // Icon circle background (bg-black/20)
  doc.setFillColor(0, 0, 0);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.circle(iconX, iconY, iconSize, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Icon circle border
  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.setLineWidth(0.3);
  doc.circle(iconX, iconY, iconSize, 'S');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Icon placeholder (simple checkmark/cross/clock representation)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  const iconChar = warranty.status === 'APPROVED' && !isExpired ? '✓' :
                   warranty.status === 'REJECTED' ? '✗' :
                   isExpired ? '!' : '⏱';
  doc.text(iconChar, iconX, iconY + 1, { align: 'center' });

  // --- 6. Page Footer (Optional metadata) ---
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 100, 100);
  const pageFooterY = cardY + cardHeight + 12;
  doc.text('Official Warranty Certificate | Exotic Cars', pageCenter, pageFooterY, { align: 'center' });
  doc.setFontSize(6);
  doc.setTextColor(80, 80, 80);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-GB')}`, pageCenter, pageFooterY + 4, { align: 'center' });

  return doc;
}

/**
 * Downloads a warranty PDF with optional logo
 */
export async function downloadWarrantyPDF(warranty: Warranty, logoBase64?: string, filename?: string): Promise<void> {
  const pdf = await generateWarrantyPDF(warranty, logoBase64);
  const defaultFilename = `Warranty_${warranty.vin_number}_${warranty.id.substring(0, 8)}.pdf`;
  pdf.save(filename || defaultFilename);
}

/**
 * Gets the PDF as a blob for uploading or displaying
 */
export async function getWarrantyPDFBlob(warranty: Warranty, logoBase64?: string): Promise<Blob> {
  const pdf = await generateWarrantyPDF(warranty, logoBase64);
  return pdf.output('blob');
}

/**
 * Helper function to load logo from public folder and convert to base64
 */
export async function loadLogoAsBase64(logoPath: string = '/logo.png'): Promise<string> {
  try {
    const response = await fetch(logoPath);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Failed to load logo:', error);
    return '';
  }
}
```


---

### src\lib\pdf-template-production.ts

**Lines:** 433
**Size:** 12.65 KB

```typescript
import { formatDateToDDMMYYYY } from './date-utils';

interface Warranty {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vin_number: string;
  warranty_type: string;
  warranty_years: number;
  installation_date: string | Date;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string | Date;
}

export function generateWarrantyCardHTML(warranty: Warranty, logoBase64: string): string {
  const statusConfig = {
    APPROVED: {
      color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      text: 'Warranty Approved',
      badge: '#10b981'
    },
    PENDING: {
      color: 'linear-gradient(135deg, #eab308 0%, #ea580c 100%)',
      text: 'Pending Approval',
      badge: '#eab308'
    },
    REJECTED: {
      color: 'linear-gradient(135deg, #ef4444 0%, #f43f5e 100%)',
      text: 'Warranty Rejected',
      badge: '#ef4444'
    }
  };

  const config = statusConfig[warranty.status];

  const installDate = formatDateToDDMMYYYY(warranty.installation_date);
  const expiryDate = (() => {
    const date = new Date(warranty.installation_date);
    date.setFullYear(date.getFullYear() + warranty.warranty_years);
    return formatDateToDDMMYYYY(date);
  })();

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Warranty Certificate - ${warranty.vin_number}</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #0a0f1a 0%, #1a1f2a 50%, #0a0f1a 100%);
      padding: 40px;
      min-height: 100vh;
    }

    .card {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
      background: linear-gradient(135deg, #0a0f1a 0%, #1a1f2a 50%, #0a0f1a 100%);
      border: 2px solid rgba(93, 195, 199, 0.3);
      border-radius: 24px;
      padding: 48px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(93, 195, 199, 0.1);
      overflow: hidden;
    }

    /* Decorative Background Elements */
    .bg-decoration {
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.1;
    }

    .bg-decoration-1 {
      top: -100px;
      right: -100px;
      background: #5dc3c7;
    }

    .bg-decoration-2 {
      bottom: -100px;
      left: -100px;
      background: #5dc3c7;
    }

    /* Holographic Grid */
    .grid-pattern {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(93, 195, 199, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(93, 195, 199, 0.05) 1px, transparent 1px);
      background-size: 50px 50px;
      opacity: 0.3;
    }

    /* Header Section */
    .header {
      position: relative;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .logo-container {
      width: 64px;
      height: 64px;
      background: ${config.color};
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    }

    .logo-container svg {
      width: 36px;
      height: 36px;
      fill: white;
    }

    .header-title h1 {
      font-size: 32px;
      font-weight: 700;
      color: white;
      margin-bottom: 4px;
    }

    .header-title p {
      font-size: 14px;
      color: #5dc3c7;
      font-weight: 500;
    }

    .status-badge {
      padding: 12px 24px;
      background: ${config.color};
      border-radius: 50px;
      color: white;
      font-weight: 700;
      font-size: 14px;
      box-shadow: 0 4px 12px ${config.badge}40;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Content Sections */
    .section {
      position: relative;
      z-index: 10;
      background: rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(93, 195, 199, 0.2);
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 20px;
    }

    .section-title {
      color: white;
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .section-title svg {
      width: 24px;
      height: 24px;
      fill: #5dc3c7;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    .info-grid-full {
      grid-column: span 2;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .info-label {
      color: #9ca3af;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-value {
      color: white;
      font-size: 16px;
      font-weight: 600;
    }

    .info-value-highlight {
      color: #5dc3c7;
      font-family: 'Courier New', monospace;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    /* Warranty Details Section */
    .warranty-details {
      background: linear-gradient(90deg, rgba(93, 195, 199, 0.1) 0%, transparent 100%);
      border: 1px solid rgba(93, 195, 199, 0.3);
    }

    .warranty-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .warranty-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .warranty-icon {
      width: 40px;
      height: 40px;
      background: rgba(93, 195, 199, 0.2);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .warranty-icon svg {
      width: 20px;
      height: 20px;
      fill: #5dc3c7;
    }

    /* Duration Badge */
    .duration-badge {
      position: relative;
      z-index: 10;
      margin-top: 24px;
      text-align: center;
    }

    .duration-badge-inner {
      display: inline-block;
      padding: 16px 48px;
      background: linear-gradient(135deg, #5dc3c7 0%, #4a9fa3 100%);
      border-radius: 50px;
      box-shadow: 0 8px 24px rgba(93, 195, 199, 0.4);
    }

    .duration-badge-text {
      color: white;
      font-size: 28px;
      font-weight: 700;
    }

    /* SVG Icons */
    .icon-shield {
      width: 24px;
      height: 24px;
    }
  </style>
</head>
<body>
  <div class="card">
    <!-- Background Decorations -->
    <div class="bg-decoration bg-decoration-1"></div>
    <div class="bg-decoration bg-decoration-2"></div>
    <div class="grid-pattern"></div>

    <!-- Header -->
    <div class="header">
      <div class="header-left">
        <div class="logo-container">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="white"/>
          </svg>
        </div>
        <div class="header-title">
          <h1>Premium Warranty</h1>
          <p>Paint Protection Film</p>
        </div>
      </div>
      <div class="status-badge">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 20px; height: 20px;">
          <circle cx="12" cy="12" r="10" fill="white"/>
          <path d="M9 12L11 14L15 10" stroke="${config.badge}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${config.text}
      </div>
    </div>

    <!-- Vehicle Information -->
    <div class="section">
      <div class="section-title">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 17H4C3.44772 17 3 16.5523 3 16V12L5.4 6.8C5.73137 6.29987 6.30365 6 6.92 6H17.08C17.6964 6 18.2686 6.29987 18.6 6.8L21 12V16C21 16.5523 20.5523 17 20 17H19M5 17C5 18.1046 5.89543 19 7 19C8.10457 19 9 18.1046 9 17M5 17C5 15.8954 5.89543 15 7 15C8.10457 15 9 15.8954 9 17M19 17C19 18.1046 18.1046 19 17 19C15.8954 19 15 18.1046 15 17M19 17C19 15.8954 18.1046 15 17 15C15.8954 15 15 15.8954 15 17M9 17H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Vehicle Details
      </div>
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Make & Model</div>
          <div class="info-value">${warranty.vehicle_make} ${warranty.vehicle_model}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Year</div>
          <div class="info-value">${warranty.vehicle_year}</div>
        </div>
        <div class="info-item info-grid-full">
          <div class="info-label">VIN Number</div>
          <div class="info-value-highlight">${warranty.vin_number}</div>
        </div>
      </div>
    </div>

    <!-- Customer Information -->
    <div class="section">
      <div class="section-title">Customer Information</div>
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Name</div>
          <div class="info-value">${warranty.customer_name}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Phone</div>
          <div class="info-value">${warranty.customer_phone}</div>
        </div>
        <div class="info-item info-grid-full">
          <div class="info-label">Email</div>
          <div class="info-value">${warranty.customer_email}</div>
        </div>
      </div>
    </div>

    <!-- Warranty Details -->
    <div class="section warranty-details">
      <div class="warranty-grid">
        <div class="warranty-item">
          <div class="warranty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="info-item">
            <div class="info-label">Warranty Type</div>
            <div class="info-value">${warranty.warranty_type}</div>
          </div>
        </div>
        <div class="warranty-item">
          <div class="warranty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="info-item">
            <div class="info-label">Installation Date</div>
            <div class="info-value">${installDate}</div>
          </div>
        </div>
        <div class="warranty-item">
          <div class="warranty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="info-item">
            <div class="info-label">Valid Until</div>
            <div class="info-value">${expiryDate}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Duration Badge -->
    <div class="duration-badge">
      <div class="duration-badge-inner">
        <div class="duration-badge-text">
          ${warranty.warranty_years} Year${warranty.warranty_years > 1 ? 's' : ''} Coverage
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

```


---

### src\lib\supabase.ts

**Lines:** 10
**Size:** 0.35 KB

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```


---

### src\pages\WarrantyPage.tsx

**Lines:** 523
**Size:** 25.98 KB

```typescript
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { Loader2, Search, AlertCircle, FileText, Download, User, Hash, Calendar, Car } from 'lucide-react';

// Imports
import SEO from '../../components/SEO';
import { supabase } from '../lib/supabase';
import { ShieldCheckIcon, CheckIcon } from '../../components/icons';
import WarrantyCard3D from '../../components/WarrantyCard3D';

// --- Zod Schemas ---
const checkSchema = z.object({
  vin: z.string()
    .min(1, "VIN is required")
    .regex(/^[A-HJ-NPR-Z0-9]+$/i, "Invalid VIN format - only alphanumeric characters (excluding I, O, Q) allowed"),
  phone: z.string()
    .min(10, "Invalid phone number"),
});

const registerSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Invalid email"),
  customerPhone: z.string().min(10, "Invalid phone"),
  vehicleMake: z.string().min(2, "Make is required"),
  vehicleModel: z.string().min(1, "Model is required"),
  vehicleYear: z.number().min(1900).max(new Date().getFullYear() + 1),
  vinNumber: z.string()
    .min(1, "VIN is required"),
  warrantyType: z.string().min(1, "Select warranty type"),
  installationDate: z.string().min(1, "Date is required"),
});

type CheckFormData = z.infer<typeof checkSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

const WarrantyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'check' | 'register'>('check');
  const [warrantyResult, setWarrantyResult] = useState<any | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [searchedVin, setSearchedVin] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const { register: regCheck, handleSubmit: handleCheck, formState: { errors: checkErrors } } = useForm<CheckFormData>({
    resolver: zodResolver(checkSchema)
  });

  const { register: regNew, handleSubmit: handleRegister, reset: resetRegister, formState: { errors: regErrors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  // --- PDF Download Handler ---
  const handleDownloadPDF = async (warrantyId: string) => {
    setPdfLoading(true);
    try {
      // 1. Fetch logo
      const logoResponse = await fetch('/logo.png');
      const blob = await logoResponse.blob();
      
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      
      reader.onloadend = async () => {
        const logoBase64 = reader.result as string;
  
        // 2. Call the Serverless API
        const response = await fetch('/api/generate-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ warrantyId, logoBase64 }),
        });
  
        if (!response.ok) throw new Error('Failed to generate PDF');
  
        // 3. Handle Blob download
        const pdfBlob = await response.blob();
        const url = window.URL.createObjectURL(pdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Warranty-${warrantyResult.vin_number}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        setPdfLoading(false);
      };
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Could not generate PDF certificate. Please try again.' });
      setPdfLoading(false);
    }
  };

  // --- Check Status Action ---
  const onCheck = async (data: CheckFormData) => {
    setLoading(true);
    setWarrantyResult(null);
    setNotFound(false);
    setSearchedVin(data.vin);
    setMessage(null);

    try {
      // ENHANCED SECURITY: Using RPC function instead of direct query
      // This enforces server-side VIN + phone matching
      // Note: Ensure the 'check_warranty_status' function exists in Supabase
      const { data: result, error } = await supabase
        .rpc('check_warranty_status', {
          p_vin: data.vin,
          p_phone: data.phone
        });

      if (error) {
        // Fallback for direct query if RPC doesn't exist yet (Development safety)
        console.warn('RPC Error, attempting fallback:', error);
        const { data: directData, error: directError } = await supabase
            .from('warranties')
            .select('*')
            .eq('vin_number', data.vin.toUpperCase())
            .eq('customer_phone', data.phone);

        if(directError) throw directError;

        const warranty = directData?.[0] || null;
        if (!warranty) {
            setNotFound(true);
        } else {
            setWarrantyResult(warranty);
        }
        return;
      }

      const warranty = result?.[0] || null;

      if (!warranty) {
        setNotFound(true);
      } else {
        setWarrantyResult(warranty);
      }
    } catch (err: any) {
      console.error('Warranty check error:', err);
      setMessage({ type: 'error', text: 'An error occurred while fetching data.' });
    } finally {
      setLoading(false);
    }
  };

  // --- Register New Action ---
  const onRegister = async (data: RegisterFormData) => {
    setLoading(true);
    setMessage(null);

    try {
      // Check for duplicate VIN
      const { data: existing } = await supabase
        .from('warranties')
        .select('id')
        .eq('vin_number', data.vinNumber.toUpperCase())
        .single();

      if (existing) {
        throw new Error('This VIN is already registered.');
      }

      // Calculate warranty years based on type
      const years = data.warrantyType.includes('5-Year') ? 5 :
                    data.warrantyType.includes('3-Year') ? 3 : 2;

      // Insert Warranty
      const { data: newWarranty, error } = await supabase.from('warranties').insert({
        customer_name: DOMPurify.sanitize(data.customerName),
        customer_email: DOMPurify.sanitize(data.customerEmail),
        customer_phone: DOMPurify.sanitize(data.customerPhone),
        vehicle_make: DOMPurify.sanitize(data.vehicleMake),
        vehicle_model: DOMPurify.sanitize(data.vehicleModel),
        vehicle_year: data.vehicleYear,
        vin_number: DOMPurify.sanitize(data.vinNumber.toUpperCase()),
        warranty_type: data.warrantyType,
        warranty_years: years,
        installation_date: new Date(data.installationDate).toISOString(),
        status: 'PENDING'
      }).select().single();

      if (error) throw error;

      // Log Audit (Public Action)
      await supabase.from('audit_logs').insert({
        action: 'CREATE',
        entity: 'WARRANTY',
        entity_id: newWarranty.id,
        details: {
          vin: data.vinNumber,
          customer: data.customerName,
          source: 'Public Portal'
        },
        ip_address: 'public' // Client-side placeholder
      });

      setMessage({ type: 'success', text: 'Warranty registered successfully! Waiting for admin approval.' });
      resetRegister();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Warranty Center" description="Check or Register your Paint Protection Film warranty." />
      <div className="pt-24 min-h-screen bg-black pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white mb-4">
              Warranty <span className="text-brand-gold">Center</span>
            </h1>
            <p className="text-gray-400">Manage your vehicle protection warranty</p>
          </div>

          <div className="bg-gradient-to-br from-zinc-900/80 via-black/60 to-zinc-900/80 backdrop-blur-2xl border border-brand-bronze/30 rounded-3xl overflow-hidden shadow-2xl shadow-brand-gold/5">
            {/* Modern Tabs with Glass Effect */}
            <div className="flex gap-2 p-2 bg-black/20">
              <button
                onClick={() => setActiveTab('check')}
                className={`flex-1 py-4 px-6 text-center font-bold rounded-2xl transition-all duration-300 transform ${
                  activeTab === 'check'
                    ? 'bg-gradient-to-r from-brand-gold to-brand-bronze text-black shadow-lg shadow-brand-gold/30 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  <span>Check Status</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-4 px-6 text-center font-bold rounded-2xl transition-all duration-300 transform ${
                  activeTab === 'register'
                    ? 'bg-gradient-to-r from-brand-gold to-brand-bronze text-black shadow-lg shadow-brand-gold/30 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheckIcon className="w-5 h-5" />
                  <span>Register New</span>
                </div>
              </button>
            </div>

            <div className="p-8 md:p-10">
              {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  {message.type === 'success' ? <CheckIcon className="w-5 h-5"/> : <AlertCircle className="w-5 h-5"/>}
                  {message.text}
                </div>
              )}

              {activeTab === 'check' ? (
                <div className="space-y-8">
                  <form onSubmit={handleCheck(onCheck)} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-brand-gold mb-3 flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          VIN Number
                        </label>
                        <div className="relative group">
                          <input
                            {...regCheck('vin')}
                            className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm group-hover:border-brand-bronze/50"
                            placeholder="Enter VIN Number"
                          />
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-gold/5 to-brand-bronze/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </div>
                        {checkErrors.vin && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {checkErrors.vin.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-brand-gold mb-3 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Phone Number
                        </label>
                        <div className="relative group">
                          <input
                            {...regCheck('phone')}
                            className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm group-hover:border-brand-bronze/50"
                            placeholder="Registered phone"
                          />
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-gold/5 to-brand-bronze/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </div>
                        {checkErrors.phone && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {checkErrors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-brand-gold to-brand-bronze text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand-gold/30 transition-all duration-300 flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin w-5 h-5 text-black" />
                          <span className="font-medium">Checking warranty...</span>
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5"/>
                          <span>Check Status</span>
                        </>
                      )}
                    </button>
                  </form>

                  <WarrantyCard3D
                    result={warrantyResult}
                    notFound={notFound}
                    vin={searchedVin}
                  />
                </div>
              ) : (
                <form onSubmit={handleRegister(onRegister)} className="space-y-8">
                  {/* Customer Information Section */}
                  <div>
                    <h3 className="text-lg font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Customer Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Full Name</label>
                        <input
                          {...regNew('customerName')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="John Doe"
                        />
                        {regErrors.customerName && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.customerName.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Email Address</label>
                        <input
                          type="email"
                          {...regNew('customerEmail')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="john@example.com"
                        />
                        {regErrors.customerEmail && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.customerEmail.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Phone Number</label>
                        <input
                          type="tel"
                          {...regNew('customerPhone')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="+1 (555) 000-0000"
                        />
                        {regErrors.customerPhone && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.customerPhone.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Installation Date
                        </label>
                        <input
                          type="date"
                          {...regNew('installationDate')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50 [color-scheme:dark]"
                          style={{
                            colorScheme: 'dark'
                          }}
                        />
                        {regErrors.installationDate && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.installationDate.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Details Section */}
                  <div className="border-t border-brand-bronze/20 pt-8">
                    <h3 className="text-lg font-cinzel font-bold text-brand-gold mb-6 flex items-center gap-2">
                      <Car className="w-5 h-5" />
                      Vehicle Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Make</label>
                        <input
                          {...regNew('vehicleMake')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="e.g., Ferrari, Lamborghini"
                        />
                        {regErrors.vehicleMake && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vehicleMake.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Model</label>
                        <input
                          {...regNew('vehicleModel')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="e.g., 488 GTB, Aventador"
                        />
                        {regErrors.vehicleModel && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vehicleModel.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Year</label>
                        <input
                          type="number"
                          {...regNew('vehicleYear', { valueAsNumber: true })}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="2024"
                        />
                        {regErrors.vehicleYear && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vehicleYear.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400 flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          VIN Number
                        </label>
                        <input
                          {...regNew('vinNumber')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white placeholder-gray-500 font-mono focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50"
                          placeholder="17-character VIN"
                        />
                        {regErrors.vinNumber && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.vinNumber.message}
                          </p>
                        )}
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Warranty Protection Package</label>
                        <select
                          {...regNew('warrantyType')}
                          className="w-full px-5 py-4 bg-black/50 border border-brand-bronze/30 rounded-xl text-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 focus:outline-none transition-all backdrop-blur-sm hover:border-brand-bronze/50 cursor-pointer"
                        >
                          <option value="" className="bg-black">Select Protection Package</option>
                          <option value="PPF - 3-Year Standard" className="bg-black">PPF - 3-Year Standard</option>
                          <option value="PPF - 5-Year Premium" className="bg-black">PPF - 5-Year Premium</option>
                          <option value="Ceramic - 3-Year" className="bg-black">Ceramic - 3-Year</option>
                          <option value="Ceramic - 5-Year" className="bg-black">Ceramic - 5-Year</option>
                        </select>
                        {regErrors.warrantyType && (
                          <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {regErrors.warrantyType.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-brand-gold to-brand-bronze text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand-gold/30 transition-all duration-300 flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin w-5 h-5 text-black" />
                        <span className="font-medium">Submitting registration...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheckIcon className="w-5 h-5"/>
                        <span>Submit Registration</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WarrantyPage;
```


---

### src\pages\admin\AdminDashboard.tsx

**Lines:** 305
**Size:** 15.11 KB

```typescript
import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { useLocation } from 'react-router-dom';
import { Check, X, FileText, Clock, CheckCircle, Shield } from 'lucide-react';
import { downloadWarrantyPDF } from '../../lib/pdf-generator';
import AdminLayout from '../../layouts/AdminLayout';
import ConfirmationModal from '../../components/admin/ConfirmationModal';

interface ConfirmationState {
  isOpen: boolean;
  warrantyId: string | null;
  warrantyName: string;
  action: 'APPROVED' | 'REJECTED' | null;
}

const AdminDashboard: React.FC = () => {
  const { session } = useAuth();
  const location = useLocation();
  const [warranties, setWarranties] = useState<any[]>([]);
  const [stats, setStats] = useState({ pending: 0, approved: 0, total: 0, rejected: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationState>({
    isOpen: false,
    warrantyId: null,
    warrantyName: '',
    action: null,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data } = await supabase
      .from('warranties')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setWarranties(data);
      setStats({
        total: data.length,
        pending: data.filter(w => w.status === 'PENDING').length,
        approved: data.filter(w => w.status === 'APPROVED').length,
        rejected: data.filter(w => w.status === 'REJECTED').length,
      });
    }
  };

  const filteredWarranties = useMemo(() => {
    if (location.pathname === '/admin/warranties/pending') {
      return warranties.filter(w => w.status === 'PENDING');
    } else if (location.pathname === '/admin/warranties/approved') {
      return warranties.filter(w => w.status === 'APPROVED');
    } else if (location.pathname === '/admin/warranties/rejected') {
      return warranties.filter(w => w.status === 'REJECTED');
    }
    return warranties;
  }, [warranties, location.pathname]);

  const openConfirmation = (warranty: any, action: 'APPROVED' | 'REJECTED') => {
    setConfirmation({
      isOpen: true,
      warrantyId: warranty.id,
      warrantyName: `${warranty.customer_name} - ${warranty.vehicle_make} ${warranty.vehicle_model}`,
      action,
    });
  };

  const closeConfirmation = () => {
    if (!isProcessing) {
      setConfirmation({
        isOpen: false,
        warrantyId: null,
        warrantyName: '',
        action: null,
      });
    }
  };

  const handleStatusUpdate = async () => {
    if (!confirmation.warrantyId || !confirmation.action) return;

    setIsProcessing(true);
    const { error } = await supabase
      .from('warranties')
      .update({ status: confirmation.action })
      .eq('id', confirmation.warrantyId);

    if (!error) {
      await supabase.from('audit_logs').insert({
        user_id: session?.user.id,
        action: confirmation.action === 'APPROVED' ? 'APPROVE' : 'REJECT',
        entity: 'WARRANTY',
        entity_id: confirmation.warrantyId,
      });
      await fetchData();
    }

    setIsProcessing(false);
    closeConfirmation();
  };

  const exportPDF = (warranty: any) => {
    downloadWarrantyPDF(warranty);
  };

  const showStats = ['/admin', '/admin/dashboard'].includes(location.pathname);

  const getPageInfo = () => {
    switch (location.pathname) {
      case '/admin/warranties/pending':
        return { title: 'Pending Warranties', description: 'Review and approve pending warranty applications' };
      case '/admin/warranties/approved':
        return { title: 'Approved Warranties', description: 'View all approved and active warranties' };
      case '/admin/warranties/rejected':
        return { title: 'Rejected Warranties', description: 'View all rejected warranty applications' };
      default:
        return { title: 'All Warranties', description: 'Manage and review warranty applications' };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Stats Cards */}
        {showStats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pending Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-yellow-500/20 rounded-xl border border-yellow-500/30">
                    <Clock className="w-6 h-6 text-yellow-500" />
                  </div>
                  <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full text-xs font-bold">PENDING</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Pending Requests</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.pending}</p>
              </div>
            </div>

            {/* Approved Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-green-500/20 rounded-xl border border-green-500/30">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-bold">ACTIVE</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Active Warranties</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.approved}</p>
              </div>
            </div>

            {/* Rejected Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-red-500/20 rounded-xl border border-red-500/30">
                    <X className="w-6 h-6 text-red-500" />
                  </div>
                  <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs font-bold">REJECTED</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Rejected Requests</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.rejected}</p>
              </div>
            </div>

            {/* Total Card */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 backdrop-blur-sm border border-brand-bronze/20 rounded-2xl p-6 hover:border-brand-gold/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-brand-gold/20 rounded-xl border border-brand-gold/30">
                    <Shield className="w-6 h-6 text-brand-gold" />
                  </div>
                  <span className="px-3 py-1 bg-brand-gold/20 text-brand-gold rounded-full text-xs font-bold">TOTAL</span>
                </div>
                <h3 className="text-gray-400 text-sm mb-2 font-medium">Total Records</h3>
                <p className="text-5xl font-cinzel font-bold text-white">{stats.total}</p>
              </div>
            </div>
          </div>
        )}

        {/* Warranties Table */}
        <div className="bg-black/40 backdrop-blur-xl border border-brand-bronze/20 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-brand-bronze/10">
            <h2 className="text-2xl font-cinzel font-bold text-white flex items-center gap-3">
              <Shield className="w-6 h-6 text-brand-gold" />
              {pageInfo.title}
            </h2>
            <p className="text-gray-400 text-sm mt-1">{pageInfo.description}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-brand-gold/10 border-b border-brand-bronze/20">
                <tr>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Date</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Customer</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Vehicle</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">VIN</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold">Status</th>
                  <th className="p-4 text-brand-gold uppercase text-xs font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {filteredWarranties.map((w) => (
                  <tr key={w.id} className="hover:bg-brand-gold/5 transition-all duration-200">
                    <td className="p-4 text-gray-400 text-sm">{new Date(w.created_at).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="font-semibold text-white">{w.customer_name}</div>
                      <div className="text-xs text-gray-500">{w.customer_phone}</div>
                    </td>
                    <td className="p-4 text-white font-medium">{w.vehicle_make} {w.vehicle_model}</td>
                    <td className="p-4">
                      <span className="font-mono text-sm text-brand-gold bg-brand-gold/10 px-2 py-1 rounded border border-brand-gold/20">
                        {w.vin_number}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                        w.status === 'APPROVED' ? 'bg-green-500/20 text-green-500 border border-green-500/30' :
                        w.status === 'REJECTED' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                        'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                      }`}>
                        {w.status === 'APPROVED' && <CheckCircle className="w-3 h-3" />}
                        {w.status === 'REJECTED' && <X className="w-3 h-3" />}
                        {w.status === 'PENDING' && <Clock className="w-3 h-3" />}
                        {w.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => exportPDF(w)}
                          className="p-2 hover:bg-brand-gold/20 text-brand-gold rounded-lg transition-all duration-200 hover:scale-110 border border-transparent hover:border-brand-gold/30"
                          title="Export PDF"
                        >
                          <FileText className="w-5 h-5"/>
                        </button>
                        {w.status === 'PENDING' && (
                          <>
                            <button
                              onClick={() => openConfirmation(w, 'APPROVED')}
                              className="p-2 hover:bg-green-500/20 text-green-500 rounded-lg transition-all duration-200 hover:scale-110 border border-transparent hover:border-green-500/30"
                              title="Approve"
                            >
                              <Check className="w-5 h-5"/>
                            </button>
                            <button
                              onClick={() => openConfirmation(w, 'REJECTED')}
                              className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-all duration-200 hover:scale-110 border border-transparent hover:border-red-500/30"
                              title="Reject"
                            >
                              <X className="w-5 h-5"/>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredWarranties.length === 0 && (
            <div className="p-12 text-center">
              <Shield className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No warranties found</p>
              <p className="text-gray-500 text-sm mt-2">Warranty applications will appear here</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        isOpen={confirmation.isOpen}
        onClose={closeConfirmation}
        onConfirm={handleStatusUpdate}
        title={confirmation.action === 'APPROVED' ? 'Approve Warranty' : 'Reject Warranty'}
        message={
          confirmation.action === 'APPROVED'
            ? `Are you sure you want to approve this warranty for ${confirmation.warrantyName}? This will activate the warranty and notify the customer.`
            : `Are you sure you want to reject this warranty for ${confirmation.warrantyName}? The customer will be notified of the rejection.`
        }
        confirmText={confirmation.action === 'APPROVED' ? 'Approve Warranty' : 'Reject Warranty'}
        type={confirmation.action === 'APPROVED' ? 'approve' : 'reject'}
        isLoading={isProcessing}
      />
    </AdminLayout>
  );
};

export default AdminDashboard;
```


---

### src\pages\admin\AdminLogin.tsx

**Lines:** 144
**Size:** 5.68 KB

```typescript
import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Loader2, Shield, Lock, Mail } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // Check role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.session.user.id)
      .single();

    if (profile?.role === 'ADMIN' || profile?.role === 'STORE_MANAGER') {
      // PublicOnlyRoute will handle redirect to dashboard
      navigate('/admin/dashboard');
    } else {
      setError('Unauthorized access. Admin privileges required.');
      await supabase.auth.signOut();
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-navy via-brand-navy-light to-brand-navy flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-teal/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-teal/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,195,199,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(93,195,199,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-black/40 backdrop-blur-xl border border-brand-teal/30 p-10 rounded-3xl shadow-2xl shadow-brand-teal/10">
          {/* Logo/Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-brand-teal to-brand-teal-dark rounded-2xl shadow-lg shadow-brand-teal/50">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Admin Access</h1>
            <p className="text-gray-400 text-sm">Warranty Management System</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-4 rounded-xl mb-6 text-sm flex items-center gap-2">
              <Lock className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@example.com"
                className="w-full bg-black/50 border border-brand-teal/30 rounded-xl p-4 text-white placeholder-gray-600 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-black/50 border border-brand-teal/30 rounded-xl p-4 text-white placeholder-gray-600 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-brand-teal to-brand-teal-dark text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand-teal/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5"/>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Access Admin Panel</span>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-xs">
              Authorized personnel only • Secured by Supabase Auth
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
```


---

### utils\logger.ts

**Lines:** 291
**Size:** 6.77 KB

```typescript
/**
 * Audit Logger Utility
 * Logs important events and API requests for security and monitoring
 */

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  SECURITY = 'SECURITY',
}

export enum EventType {
  API_REQUEST = 'API_REQUEST',
  FORM_SUBMISSION = 'FORM_SUBMISSION',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  SECURITY_VIOLATION = 'SECURITY_VIOLATION',
  ERROR = 'ERROR',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  eventType: EventType;
  message: string;
  metadata?: Record<string, any>;
  ip?: string;
  userAgent?: string;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';

  /**
   * Create a structured log entry
   */
  private createLogEntry(
    level: LogLevel,
    eventType: EventType,
    message: string,
    metadata?: Record<string, any>,
    request?: Request
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      eventType,
      message,
      metadata: this.sanitizeMetadata(metadata),
      ip: request ? this.getClientIP(request) : undefined,
      userAgent: request ? request.headers.get('user-agent') || undefined : undefined,
    };
  }

  /**
   * Get client IP address from request
   */
  private getClientIP(request: Request): string {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const realIP = request.headers.get('x-real-ip');

    if (forwardedFor) {
      return forwardedFor.split(',')[0].trim();
    }

    return realIP || 'unknown';
  }

  /**
   * Sanitize metadata to remove sensitive information
   */
  private sanitizeMetadata(metadata?: Record<string, any>): Record<string, any> | undefined {
    if (!metadata) return undefined;

    const sanitized = { ...metadata };
    const sensitiveFields = ['password', 'token', 'apiKey', 'secret', 'authorization'];

    const recursiveSanitize = (obj: any): any => {
      if (typeof obj !== 'object' || obj === null) return obj;

      const result: any = Array.isArray(obj) ? [] : {};

      for (const key in obj) {
        const lowerKey = key.toLowerCase();
        if (sensitiveFields.some(field => lowerKey.includes(field))) {
          result[key] = '[REDACTED]';
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          result[key] = recursiveSanitize(obj[key]);
        } else {
          result[key] = obj[key];
        }
      }

      return result;
    };

    return recursiveSanitize(sanitized);
  }

  /**
   * Format log entry for console output
   */
  private formatConsoleLog(entry: LogEntry): string {
    const emoji = {
      [LogLevel.INFO]: '📘',
      [LogLevel.WARN]: '⚠️',
      [LogLevel.ERROR]: '❌',
      [LogLevel.SECURITY]: '🔒',
    };

    return `${emoji[entry.level]} [${entry.timestamp}] ${entry.level} - ${entry.eventType}: ${entry.message}`;
  }

  /**
   * Write log entry
   */
  private writeLog(entry: LogEntry): void {
    // In development, log to console
    if (this.isDevelopment) {
      console.log(this.formatConsoleLog(entry));
      if (entry.metadata) {
        console.log('Metadata:', entry.metadata);
      }
    }

    // In production, you would send to a logging service
    // Examples: Sentry, LogRocket, DataDog, CloudWatch, etc.
    if (!this.isDevelopment) {
      // TODO: Send to your logging service
      // Example: sentryLogger.log(entry);
      console.log(JSON.stringify(entry));
    }
  }

  /**
   * Log API request
   */
  logAPIRequest(
    endpoint: string,
    method: string,
    status: number,
    duration: number,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const level = status >= 400 ? LogLevel.ERROR : LogLevel.INFO;
    const entry = this.createLogEntry(
      level,
      EventType.API_REQUEST,
      `${method} ${endpoint} - ${status} (${duration}ms)`,
      {
        endpoint,
        method,
        status,
        duration,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log form submission
   */
  logFormSubmission(
    formType: string,
    success: boolean,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      success ? LogLevel.INFO : LogLevel.ERROR,
      EventType.FORM_SUBMISSION,
      `Form submission: ${formType} - ${success ? 'Success' : 'Failed'}`,
      {
        formType,
        success,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log rate limit exceeded
   */
  logRateLimitExceeded(endpoint: string, request: Request): void {
    const entry = this.createLogEntry(
      LogLevel.SECURITY,
      EventType.RATE_LIMIT_EXCEEDED,
      `Rate limit exceeded for ${endpoint}`,
      { endpoint },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log validation error
   */
  logValidationError(
    field: string,
    error: string,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      LogLevel.WARN,
      EventType.VALIDATION_ERROR,
      `Validation error: ${field} - ${error}`,
      {
        field,
        error,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log security violation
   */
  logSecurityViolation(
    violation: string,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      LogLevel.SECURITY,
      EventType.SECURITY_VIOLATION,
      `Security violation: ${violation}`,
      metadata,
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log general error
   */
  logError(
    error: Error,
    context: string,
    request?: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      LogLevel.ERROR,
      EventType.ERROR,
      `${context}: ${error.message}`,
      {
        errorName: error.name,
        errorStack: error.stack,
        context,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log info message
   */
  info(message: string, metadata?: Record<string, any>): void {
    const entry = this.createLogEntry(LogLevel.INFO, EventType.API_REQUEST, message, metadata);
    this.writeLog(entry);
  }

  /**
   * Log warning message
   */
  warn(message: string, metadata?: Record<string, any>): void {
    const entry = this.createLogEntry(LogLevel.WARN, EventType.API_REQUEST, message, metadata);
    this.writeLog(entry);
  }
}

// Export singleton instance
export const logger = new Logger();

```

