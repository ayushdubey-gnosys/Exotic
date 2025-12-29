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
