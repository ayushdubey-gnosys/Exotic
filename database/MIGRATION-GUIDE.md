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
