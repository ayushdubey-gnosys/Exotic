import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!;

/**
 * Keep-alive cron job that creates and deletes a dummy warranty entry
 * This keeps the database active and prevents it from going idle
 * Runs every 5 days via Vercel Cron
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Verify this is called by Vercel Cron
  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Generate dummy data
    const dummyWarranty = {
      customer_name: '[SYSTEM] Keep-Alive Test Entry',
      customer_email: 'keepalive@system.test',
      customer_phone: '+91 0000000000',
      vehicle_make: 'TEST',
      vehicle_model: 'SYSTEM_KEEPALIVE',
      vehicle_year: 2024,
      vin_number: 'KEEPALIVE-' + Date.now(),
      warranty_type: 'SYSTEM_TEST',
      warranty_years: 1,
      installation_date: new Date().toISOString(),
      status: 'PENDING' as const,
    };

    // Insert dummy entry
    const { data: insertedData, error: insertError } = await supabase
      .from('warranties')
      .insert(dummyWarranty)
      .select()
      .single();

    if (insertError) {
      console.error('Failed to insert dummy entry:', insertError);
      return res.status(500).json({
        error: 'Failed to insert dummy entry',
        details: insertError.message
      });
    }

    console.log('Dummy entry created:', insertedData.id);

    // Wait 5 seconds before deletion
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Delete the dummy entry
    const { error: deleteError } = await supabase
      .from('warranties')
      .delete()
      .eq('id', insertedData.id);

    if (deleteError) {
      console.error('Failed to delete dummy entry:', deleteError);
      return res.status(500).json({
        error: 'Failed to delete dummy entry',
        details: deleteError.message
      });
    }

    console.log('Dummy entry deleted:', insertedData.id);

    return res.status(200).json({
      success: true,
      message: 'Database keep-alive operation completed successfully',
      entryId: insertedData.id,
      timestamp: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('Keep-alive cron error:', error);
    return res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
}
