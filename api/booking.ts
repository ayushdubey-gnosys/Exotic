import type { VercelRequest, VercelResponse } from '@vercel/node';
import { appendToSheet, getSheetConfig } from './_lib/googleSheets';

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
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Rate limiting
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(ip)) {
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
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (type !== 'booking') {
      return res.status(400).json({ error: 'Invalid submission type' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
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

    return res.status(200).json({
      success: true,
      message: 'Booking submitted successfully',
    });
  } catch (error) {
    console.error('Booking submission error:', error);
    return res.status(500).json({
      error: 'Failed to submit booking. Please try again later.',
    });
  }
}
