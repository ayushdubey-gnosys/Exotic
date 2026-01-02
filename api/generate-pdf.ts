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
    iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` // Clock icon
  };

  if (warranty.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: '#ef4444', // red-500
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'rgba(239, 68, 68, 0.2)',
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>` // XCircle
    };
  } else if (warranty.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: '#f87171', // red-400
        bg: 'rgba(239, 68, 68, 0.1)',
        border: 'rgba(239, 68, 68, 0.2)',
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>` // AlertCircle
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: '#34d399', // emerald-400
        bg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.2)',
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 11 12 14 16 10"/></svg>` // CheckCircle
      };
    }
  }

  // Icon SVGs
  const shieldCheckIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;
  const userIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  const carIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14"/><path d="M5 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2"/><path d="M7 17v5"/><path d="M17 17v5"/><circle cx="7" cy="13" r="1"/><circle cx="17" cy="13" r="1"/></svg>`;
  const hashIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`;
  const calendarIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@400;600&display=swap');

    @page { margin: 0; size: A4; }
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background: #000;
      padding: 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }

    .card-wrapper {
      width: 100%;
      max-width: 672px; /* max-w-2xl = 42rem = 672px */
      margin: 0 auto;
    }

    .warranty-card {
      position: relative;
      background: #0a0f1a;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
    }

    /* Card Border */
    .card-border {
      position: absolute;
      inset: 0;
      border-radius: 24px;
      border: 1px solid rgba(155, 118, 83, 0.3);
      pointer-events: none;
      z-index: 20;
    }

    /* Background Texture */
    .bg-texture {
      position: absolute;
      inset: 0;
      z-index: 0;
    }

    .bg-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #18181b 0%, #000 50%, #18181b 100%);
    }

    .bg-pattern {
      position: absolute;
      inset: 0;
      background: linear-gradient(45deg, transparent 25%, rgba(155, 118, 83, 0.03) 50%, transparent 75%, transparent 100%);
      background-size: 20px 20px;
    }

    .glow-top {
      position: absolute;
      top: 0;
      right: 0;
      width: 256px;
      height: 256px;
      background: radial-gradient(circle, rgba(155, 118, 83, 0.1) 0%, transparent 70%);
      filter: blur(80px);
    }

    .glow-bottom {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 256px;
      height: 256px;
      background: radial-gradient(circle, rgba(155, 118, 83, 0.1) 0%, transparent 70%);
      filter: blur(80px);
    }

    /* Card Content */
    .card-content {
      position: relative;
      z-index: 10;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    /* Header */
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .header-title h1 {
      font-family: 'Cinzel', serif;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 0.025em;
      color: #fff;
      margin-bottom: 4px;
    }

    .header-subtitle {
      font-size: 12px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #9B7653;
      margin-top: 4px;
    }

    .logo-container {
      width: 64px;
      height: 64px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 50%;
      padding: 8px;
      backdrop-filter: blur(4px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      image-rendering: -webkit-optimize-contrast;
      image-rendering: crisp-edges;
      -webkit-backface-visibility: hidden;
      -webkit-transform: translateZ(0) scale(1.0, 1.0);
      transform: translateZ(0);
    }

    .logo-container svg {
      width: 100%;
      height: 100%;
    }

    /* Main Grid Details */
    .details-grid {
      padding: 32px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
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
      stroke: rgba(192, 192, 192, 0.6);
    }

    .detail-label-text {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 600;
    }

    .detail-value {
      color: #fff;
      font-size: 18px;
      line-height: 1.2;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .detail-value.warranty-type {
      font-family: 'Cinzel', serif;
      font-weight: 700;
      color: #9B7653;
    }

    .detail-value.vin {
      font-family: 'Courier New', monospace;
      letter-spacing: 0.05em;
      font-size: 16px;
    }

    .detail-value.date {
      font-family: 'Courier New', monospace;
    }

    .detail-value.semibold {
      font-weight: 600;
    }

    /* Footer Status Bar */
    .status-footer {
      padding: 20px 32px;
      margin-top: 8px;
      background: ${statusConfig.bg};
      border-top: 1px solid ${statusConfig.border};
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .status-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .status-ping {
      position: relative;
      display: flex;
      height: 12px;
      width: 12px;
    }

    .ping-dot {
      position: relative;
      display: inline-flex;
      border-radius: 50%;
      height: 12px;
      width: 12px;
      background: ${statusConfig.color};
    }

    .status-text {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: ${statusConfig.color};
    }

    .status-icon {
      padding: 8px;
      border-radius: 50%;
      border: 1px solid ${statusConfig.border};
      background: rgba(0, 0, 0, 0.2);
      color: ${statusConfig.color};
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .status-icon svg {
      width: 20px;
      height: 20px;
      stroke: ${statusConfig.color};
    }

  </style>
</head>
<body>
  <div class="card-wrapper">
    <div class="warranty-card">
      <!-- Card Border -->
      <div class="card-border"></div>

      <!-- Background Texture -->
      <div class="bg-texture">
        <div class="bg-gradient"></div>
        <div class="bg-pattern"></div>
        <div class="glow-top"></div>
        <div class="glow-bottom"></div>
      </div>

      <!-- Card Content -->
      <div class="card-content">

        <!-- Header -->
        <div class="card-header">
          <div class="header-title">
            <h1>Exotic Cars</h1>
            <p class="header-subtitle">Warranty Card</p>
          </div>
          <div class="logo-container">
            ${logoPath ? `<img src="${logoPath}" class="logo-img" alt="Logo" />` : '<span style="font-size: 24px; color: #9B7653;">E</span>'}
          </div>
        </div>

        <!-- Main Grid Details -->
        <div class="details-grid">
          <!-- Warranty Type -->
          <div class="detail-item">
            <div class="detail-label">
              ${shieldCheckIcon}
              <span class="detail-label-text">Warranty Type</span>
            </div>
            <div class="detail-value warranty-type">${warranty.warranty_type}</div>
          </div>

          <!-- Registered To -->
          <div class="detail-item">
            <div class="detail-label">
              ${userIcon}
              <span class="detail-label-text">Registered To</span>
            </div>
            <div class="detail-value semibold">${warranty.customer_name}</div>
          </div>

          <!-- Vehicle -->
          <div class="detail-item">
            <div class="detail-label">
              ${carIcon}
              <span class="detail-label-text">Vehicle</span>
            </div>
            <div class="detail-value semibold">${warranty.vehicle_make} ${warranty.vehicle_model}</div>
          </div>

          <!-- VIN Number -->
          <div class="detail-item">
            <div class="detail-label">
              ${hashIcon}
              <span class="detail-label-text">VIN Number</span>
            </div>
            <div class="detail-value vin">${warranty.vin_number.toUpperCase()}</div>
          </div>

          <!-- Installed Date -->
          <div class="detail-item">
            <div class="detail-label">
              ${calendarIcon}
              <span class="detail-label-text">Installed Date</span>
            </div>
            <div class="detail-value date">${formatDate(installDate)}</div>
          </div>

          <!-- Expires On -->
          <div class="detail-item">
            <div class="detail-label">
              ${calendarIcon}
              <span class="detail-label-text">Expires On</span>
            </div>
            <div class="detail-value date">${formatDate(expiresOn)}</div>
          </div>
        </div>

        <!-- Footer Status Bar -->
        <div class="status-footer">
          <div class="status-left">
            <span class="status-ping">
              <span class="ping-dot"></span>
            </span>
            <span class="status-text">${statusConfig.text}</span>
          </div>

          <div class="status-icon">
            ${statusConfig.iconSvg}
          </div>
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