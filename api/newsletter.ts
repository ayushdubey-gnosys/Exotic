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
