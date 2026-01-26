import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import puppeteer from 'puppeteer-core';
import chrome from '@sparticuz/chromium';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

// Initialize Supabase (Server-side)
const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);

/**
 * HTML Generator matching WarrantyCard3D component pixel-by-pixel
 */
function getHtmlContent(warranty: any, logoPath: string): string {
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
    iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>` // Clock icon
  };

  if (warranty.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: '#ef4444', // red-500
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'rgba(239, 68, 68, 0.2)',
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6"/><path d="M9 9l6 6"/></svg>` // XCircle
    };
  } else if (warranty.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: '#f87171', // red-400
        bg: 'rgba(239, 68, 68, 0.1)',
        border: 'rgba(239, 68, 68, 0.2)',
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><circle cx="12" cy="16" r="0.5" fill="currentColor"/></svg>` // AlertCircle
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: '#34d399', // emerald-400
        bg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.2)',
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>` // CheckCircle
      };
    }
  }

  // Icon SVGs
  const shieldCheckIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;
  const userIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  const carIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14"/><path d="M5 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2"/><path d="M7 17v5"/><path d="M17 17v5"/><circle cx="7" cy="13" r="1"/><circle cx="17" cy="13" r="1"/></svg>`;
  const hashIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`;
  const calendarIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
  const mapPinIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;

  // Phone icon for contact
  const phoneIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
  const mailIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
  const globeIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

    @page { margin: 0; size: A4; }
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background: linear-gradient(180deg, #0a0a0a 0%, #111 100%);
      min-height: 100vh;
      padding: 0;
    }

    .certificate {
      position: relative;
      width: 100%;
      min-height: 100vh;
      background: linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #0d0d0d 100%);
      overflow: hidden;
    }

    /* Decorative Background Elements */
    .bg-pattern {
      position: absolute;
      inset: 0;
      background-image:
        radial-gradient(circle at 20% 20%, rgba(155, 118, 83, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(155, 118, 83, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 50% 50%, rgba(155, 118, 83, 0.03) 0%, transparent 70%);
      z-index: 0;
    }

    .corner-ornament {
      position: absolute;
      width: 120px;
      height: 120px;
      border: 2px solid rgba(155, 118, 83, 0.3);
      z-index: 1;
    }

    .corner-tl { top: 20px; left: 20px; border-right: none; border-bottom: none; }
    .corner-tr { top: 20px; right: 20px; border-left: none; border-bottom: none; }
    .corner-bl { bottom: 20px; left: 20px; border-right: none; border-top: none; }
    .corner-br { bottom: 20px; right: 20px; border-left: none; border-top: none; }

    /* Main Content */
    .content {
      position: relative;
      z-index: 10;
      padding: 50px 40px;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    /* Header Section */
    .header {
      text-align: center;
      padding-bottom: 30px;
      border-bottom: 1px solid rgba(155, 118, 83, 0.2);
      margin-bottom: 30px;
    }

    .logo-section {
      display: flex;
      justify-content: center;
      margin-bottom: 20px;
    }

    .logo-container {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, rgba(155, 118, 83, 0.2) 0%, rgba(155, 118, 83, 0.1) 100%);
      border-radius: 50%;
      padding: 12px;
      border: 2px solid rgba(155, 118, 83, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .company-name {
      font-family: 'Cinzel', serif;
      font-size: 32px;
      font-weight: 700;
      color: #fff;
      letter-spacing: 0.1em;
      margin-bottom: 5px;
    }

    .company-tagline {
      font-size: 11px;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: #9B7653;
      margin-bottom: 15px;
    }

    .certificate-title {
      font-family: 'Cinzel', serif;
      font-size: 28px;
      font-weight: 600;
      color: #9B7653;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      margin-top: 10px;
    }

    .certificate-subtitle {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
      letter-spacing: 0.1em;
      margin-top: 8px;
    }

    /* Status Badge */
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 24px;
      background: ${statusConfig.bg};
      border: 1px solid ${statusConfig.border};
      border-radius: 30px;
      margin-top: 20px;
    }

    .status-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: ${statusConfig.color};
    }

    .status-text {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: ${statusConfig.color};
    }

    /* Main Card */
    .main-card {
      background: linear-gradient(135deg, rgba(26, 26, 26, 0.9) 0%, rgba(15, 15, 15, 0.95) 100%);
      border: 1px solid rgba(155, 118, 83, 0.25);
      border-radius: 16px;
      padding: 35px;
      margin-bottom: 25px;
      flex: 1;
    }

    .section-title {
      font-family: 'Cinzel', serif;
      font-size: 14px;
      font-weight: 600;
      color: #9B7653;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 1px solid rgba(155, 118, 83, 0.2);
    }

    /* Details Grid */
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px 40px;
      margin-bottom: 30px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .detail-item.full-width {
      grid-column: span 2;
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
      stroke: rgba(155, 118, 83, 0.7);
    }

    .detail-label-text {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      font-weight: 600;
    }

    .detail-value {
      color: #fff;
      font-size: 16px;
      font-weight: 500;
      line-height: 1.4;
      padding-left: 22px;
    }

    .detail-value.highlight {
      font-family: 'Cinzel', serif;
      font-size: 18px;
      font-weight: 700;
      color: #9B7653;
    }

    .detail-value.mono {
      font-family: 'Courier New', monospace;
      letter-spacing: 0.08em;
      font-size: 15px;
    }

    /* Warranty Coverage Section */
    .coverage-section {
      background: rgba(155, 118, 83, 0.05);
      border: 1px solid rgba(155, 118, 83, 0.15);
      border-radius: 12px;
      padding: 20px 25px;
      margin-top: 10px;
    }

    .coverage-title {
      font-family: 'Cinzel', serif;
      font-size: 12px;
      font-weight: 600;
      color: #9B7653;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 15px;
    }

    .coverage-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .coverage-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
      color: rgba(255, 255, 255, 0.7);
    }

    .coverage-check {
      width: 16px;
      height: 16px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.3);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .coverage-check svg {
      width: 10px;
      height: 10px;
      stroke: #10b981;
    }

    /* Footer Section */
    .footer {
      border-top: 1px solid rgba(155, 118, 83, 0.2);
      padding-top: 25px;
      margin-top: auto;
    }

    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
      color: rgba(255, 255, 255, 0.6);
    }

    .contact-item svg {
      width: 14px;
      height: 14px;
      stroke: rgba(155, 118, 83, 0.7);
    }

    .certificate-id {
      text-align: right;
    }

    .cert-id-label {
      font-size: 9px;
      color: rgba(255, 255, 255, 0.4);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .cert-id-value {
      font-family: 'Courier New', monospace;
      font-size: 11px;
      color: rgba(155, 118, 83, 0.8);
      letter-spacing: 0.05em;
    }

    .footer-note {
      text-align: center;
      margin-top: 20px;
      padding-top: 15px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }

    .footer-note p {
      font-size: 9px;
      color: rgba(255, 255, 255, 0.35);
      letter-spacing: 0.05em;
    }

    /* Decorative line */
    .decorative-line {
      width: 60px;
      height: 2px;
      background: linear-gradient(90deg, transparent, #9B7653, transparent);
      margin: 0 auto;
    }

  </style>
</head>
<body>
  <div class="certificate">
    <!-- Background Pattern -->
    <div class="bg-pattern"></div>

    <!-- Corner Ornaments -->
    <div class="corner-ornament corner-tl"></div>
    <div class="corner-ornament corner-tr"></div>
    <div class="corner-ornament corner-bl"></div>
    <div class="corner-ornament corner-br"></div>

    <!-- Main Content -->
    <div class="content">

      <!-- Header -->
      <div class="header">
        <div class="logo-section">
          <div class="logo-container">
            ${logoPath ? `<img src="${logoPath}" class="logo-img" alt="Logo" />` : '<span style="font-size: 28px; color: #9B7653; font-family: Cinzel, serif; font-weight: 700;">E</span>'}
          </div>
        </div>
        <h1 class="company-name">Exotic Car Detailing Studio</h1>
        <p class="company-tagline">We Detail With Passion</p>
        <div class="decorative-line"></div>
        <h2 class="certificate-title">Warranty Certificate</h2>
        <p class="certificate-subtitle">Official Protection Documentation</p>

        <div class="status-badge">
          <span class="status-dot"></span>
          <span class="status-text">${statusConfig.text}</span>
        </div>
      </div>

      <!-- Main Card -->
      <div class="main-card">
        <h3 class="section-title">Warranty Details</h3>

        <div class="details-grid">
          <!-- Product Name -->
          <div class="detail-item">
            <div class="detail-label">
              ${shieldCheckIcon}
              <span class="detail-label-text">Product Name</span>
            </div>
            <div class="detail-value highlight">${warranty.warranty_type}</div>
          </div>

          <!-- Registered To -->
          <div class="detail-item">
            <div class="detail-label">
              ${userIcon}
              <span class="detail-label-text">Registered To</span>
            </div>
            <div class="detail-value">${warranty.customer_name}</div>
          </div>

          <!-- Vehicle -->
          <div class="detail-item">
            <div class="detail-label">
              ${carIcon}
              <span class="detail-label-text">Vehicle</span>
            </div>
            <div class="detail-value">${warranty.vehicle_make} ${warranty.vehicle_model} (${warranty.vehicle_year})</div>
          </div>

          <!-- VIN/Car Number -->
          <div class="detail-item">
            <div class="detail-label">
              ${hashIcon}
              <span class="detail-label-text">VIN / Car Number</span>
            </div>
            <div class="detail-value mono">${warranty.vin_number.toUpperCase()}</div>
          </div>

          <!-- Installation Date -->
          <div class="detail-item">
            <div class="detail-label">
              ${calendarIcon}
              <span class="detail-label-text">Installation Date</span>
            </div>
            <div class="detail-value mono">${formatDate(installDate)}</div>
          </div>

          <!-- Expiry Date -->
          <div class="detail-item">
            <div class="detail-label">
              ${calendarIcon}
              <span class="detail-label-text">Valid Until</span>
            </div>
            <div class="detail-value mono">${formatDate(expiresOn)}</div>
          </div>

          <!-- Branch -->
          <div class="detail-item">
            <div class="detail-label">
              ${mapPinIcon}
              <span class="detail-label-text">Service Branch</span>
            </div>
            <div class="detail-value">${warranty.branch || 'N/A'}</div>
          </div>

          <!-- Warranty Duration -->
          <div class="detail-item">
            <div class="detail-label">
              ${shieldCheckIcon}
              <span class="detail-label-text">Warranty Period</span>
            </div>
            <div class="detail-value">${warranty.warranty_years} Year${warranty.warranty_years > 1 ? 's' : ''}</div>
          </div>
        </div>

        <!-- Coverage Section -->
        <div class="coverage-section">
          <h4 class="coverage-title">Warranty Coverage Includes</h4>
          <div class="coverage-list">
            <div class="coverage-item">
              <span class="coverage-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <span>Protection against yellowing</span>
            </div>
            <div class="coverage-item">
              <span class="coverage-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <span>Cracking & peeling coverage</span>
            </div>
            <div class="coverage-item">
              <span class="coverage-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <span>Staining protection</span>
            </div>
            <div class="coverage-item">
              <span class="coverage-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <span>Manufacturing defects</span>
            </div>
            <div class="coverage-item">
              <span class="coverage-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <span>Bubbling & lifting issues</span>
            </div>
            <div class="coverage-item">
              <span class="coverage-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <span>Professional installation warranty</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <div class="footer-content">
          <div class="contact-info">
            <div class="contact-item">
              ${phoneIcon}
              <span>+91 74350 10050</span>
            </div>
            <div class="contact-item">
              ${mailIcon}
              <span>info@exoticcars.in</span>
            </div>
            <div class="contact-item">
              ${globeIcon}
              <span>www.exoticcars.in</span>
            </div>
          </div>
          <div class="certificate-id">
            <p class="cert-id-label">Certificate ID</p>
            <p class="cert-id-value">${warranty.id.substring(0, 8).toUpperCase()}</p>
          </div>
        </div>
        <div class="footer-note">
          <p>This certificate is issued by Exotic Car Detailing Studio and serves as proof of warranty coverage.</p>
          <p style="margin-top: 4px;">Terms and conditions apply. Visit our website for complete warranty policy details.</p>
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

  // Create temporary directory for HTML and logo
  const tempDir = path.join(os.tmpdir(), 'warranty-pdf-' + Date.now());
  let browser;

  try {
    const { warrantyId } = req.body;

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

    // 2. Create temp directory
    fs.mkdirSync(tempDir, { recursive: true });
    console.log('Created temp directory:', tempDir);

    // 3. Copy SVG logo to temp directory (SVG gives best quality)
    // Multiple possible paths for different environments
    const logoSearchPaths = [
      path.join(process.cwd(), 'public', 'logo.svg'),
      path.join(process.cwd(), 'logo.svg'),
      path.join(__dirname, '..', 'public', 'logo.svg'),
      path.join(__dirname, '..', '..', 'public', 'logo.svg'),
      './public/logo.svg',
    ];

    let logoFileName = '';
    let logoFound = false;

    for (const srcPath of logoSearchPaths) {
      try {
        if (fs.existsSync(srcPath)) {
          const tempLogoPath = path.join(tempDir, 'logo.svg');
          fs.copyFileSync(srcPath, tempLogoPath);
          logoFileName = './logo.svg';
          logoFound = true;
          console.log('✓ Logo copied from:', srcPath);
          break;
        } else {
          console.log('✗ Logo not found at:', srcPath);
        }
      } catch (err) {
        console.error('✗ Failed to copy logo from', srcPath, ':', err);
      }
    }

    if (!logoFound) {
      console.warn('⚠ No logo file found in any path, proceeding without logo');
      console.log('Searched paths:', logoSearchPaths);
      logoFileName = ''; // Will show fallback "E"
    }

    // 4. Generate HTML with relative logo path
    const htmlContent = getHtmlContent(warranty, logoFileName);

    // 5. Write HTML to temp file
    const tempHtmlPath = path.join(tempDir, 'warranty.html');
    fs.writeFileSync(tempHtmlPath, htmlContent);
    console.log('HTML written to:', tempHtmlPath);

    // 6. Launch Chrome
    browser = await puppeteer.launch({
      args: [
        ...chrome.args,
        '--allow-file-access-from-files',
        '--disable-web-security'
      ],
      executablePath: await chrome.executablePath(),
      headless: true,
    });

    const page = await browser.newPage();

    // 7. Set viewport for better rendering
    await page.setViewport({
      width: 595,
      height: 842,
      deviceScaleFactor: 3
    });

    // 8. Navigate to temp HTML file using file:/// protocol
    const fileUrl = `file:///${tempHtmlPath.replace(/\\/g, '/')}`;
    console.log('Loading HTML from:', fileUrl);
    await page.goto(fileUrl, {
      waitUntil: 'networkidle0',
      timeout: 10000
    });

    // 9. Wait for images to load
    try {
      await page.waitForSelector('img', { timeout: 5000 });
      await page.evaluate(() => {
        return Promise.all(
          Array.from(document.images)
            .filter(img => !img.complete)
            .map(img => new Promise(resolve => {
              img.onload = img.onerror = resolve;
            }))
        );
      });
      await new Promise(r => setTimeout(r, 1000));
      console.log('Images loaded');
    } catch (err) {
      console.log('No images found or timeout');
    }

    // 10. Emulate screen media
    await page.emulateMediaType('screen');

    // 11. Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      },
      preferCSSPageSize: false,
      omitBackground: false,
      scale: 1.0,
    });

    console.log('PDF generated, size:', pdfBuffer.length, 'bytes');

    if (!pdfBuffer || pdfBuffer.length === 0) {
      throw new Error('PDF buffer is empty');
    }

    // 12. Return PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Warranty-${warranty.vin_number}.pdf"`);
    res.send(pdfBuffer);

  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ error: error.message });
  } finally {
    // Cleanup
    if (browser) {
      await browser.close();
    }

    try {
      if (fs.existsSync(tempDir)) {
        fs.rmSync(tempDir, { recursive: true, force: true });
        console.log('Cleaned up temp directory');
      }
    } catch (cleanupError) {
      console.error('Failed to clean up temp directory:', cleanupError);
    }
  }
}