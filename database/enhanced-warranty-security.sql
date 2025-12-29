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
