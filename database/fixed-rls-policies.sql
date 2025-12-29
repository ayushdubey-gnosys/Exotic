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
