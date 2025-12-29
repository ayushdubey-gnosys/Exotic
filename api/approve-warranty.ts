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