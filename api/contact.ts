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
