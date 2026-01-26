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
 * HTML Generator - Premium Warranty Card Design
 */
function getHtmlContent(warranty: any, logoBase64: string): string {
  // Format dates
  const installDate = new Date(warranty.installation_date);
  const expiresOn = new Date(installDate);
  expiresOn.setFullYear(expiresOn.getFullYear() + (warranty.warranty_years || 5));

  const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const isExpired = new Date() > expiresOn;

  // Status Configuration
  let statusText = 'PENDING APPROVAL';
  let statusColor = '#eab308';
  let statusIcon = '⏳';

  if (warranty.status === 'REJECTED') {
    statusText = 'WARRANTY REJECTED';
    statusColor = '#ef4444';
    statusIcon = '✕';
  } else if (warranty.status === 'APPROVED') {
    if (isExpired) {
      statusText = 'WARRANTY EXPIRED';
      statusColor = '#f87171';
      statusIcon = '!';
    } else {
      statusText = 'ACTIVE WARRANTY';
      statusColor = '#10b981';
      statusIcon = '✓';
    }
  }

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Inter', sans-serif;
      background: #0a0a0a;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
    }

    .card {
      width: 800px;
      background: linear-gradient(135deg, #0d1117 0%, #161b22 50%, #0d1117 100%);
      border-radius: 24px;
      overflow: hidden;
      position: relative;
      box-shadow: 0 25px 80px rgba(0,0,0,0.5);
    }

    /* Gold border effect */
    .card::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 24px;
      padding: 1px;
      background: linear-gradient(135deg, #9B7653 0%, #c9a86c 25%, #9B7653 50%, #7a5d3a 75%, #9B7653 100%);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
    }

    /* Inner glow */
    .card::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(155,118,83,0.15) 0%, transparent 70%);
      pointer-events: none;
    }

    /* Header */
    .header {
      padding: 30px 35px 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      position: relative;
      z-index: 10;
    }

    .brand {
      flex: 1;
    }

    .brand h1 {
      font-family: 'Cinzel', serif;
      font-size: 28px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }

    .brand .tagline {
      font-size: 12px;
      color: #c9a86c;
      font-style: italic;
      margin-bottom: 6px;
    }

    .brand .subtitle {
      font-size: 11px;
      color: #9B7653;
      letter-spacing: 0.25em;
      text-transform: uppercase;
    }

    .logo {
      width: 70px;
      height: 70px;
      border: 2px solid rgba(155,118,83,0.4);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.3);
    }

    .logo img {
      width: 50px;
      height: 50px;
      object-fit: contain;
    }

    /* Main Content */
    .content {
      display: flex;
      padding: 0 35px 25px;
      gap: 30px;
      position: relative;
      z-index: 10;
    }

    /* Left Panel - Info */
    .info-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .info-section {
      background: rgba(0,0,0,0.3);
      border: 1px solid rgba(155,118,83,0.2);
      border-radius: 12px;
      padding: 18px 20px;
    }

    .info-label {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .info-label span {
      font-size: 10px;
      color: rgba(255,255,255,0.5);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 600;
    }

    .info-value {
      font-size: 18px;
      font-weight: 600;
      color: #ffffff;
    }

    .info-value.gold {
      color: #c9a86c;
      font-family: 'Cinzel', serif;
      font-weight: 700;
    }

    .info-value.mono {
      font-family: 'Courier New', monospace;
      letter-spacing: 0.05em;
    }

    /* Info Grid */
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .info-grid .info-section {
      padding: 14px 16px;
    }

    .info-grid .info-value {
      font-size: 14px;
    }

    /* Right Panel - Car Image */
    .car-panel {
      width: 320px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(155,118,83,0.05) 0%, transparent 100%);
      border-radius: 16px;
      border: 1px solid rgba(155,118,83,0.15);
      overflow: hidden;
    }

    .car-placeholder {
      text-align: center;
      padding: 40px;
    }

    .car-icon {
      font-size: 80px;
      margin-bottom: 15px;
      opacity: 0.3;
    }

    .car-name {
      font-family: 'Cinzel', serif;
      font-size: 20px;
      color: #9B7653;
      font-weight: 600;
    }

    .car-model {
      font-size: 14px;
      color: rgba(255,255,255,0.4);
      margin-top: 5px;
    }

    /* Status Footer */
    .status-bar {
      background: rgba(16, 185, 129, 0.1);
      border-top: 1px solid rgba(16, 185, 129, 0.2);
      padding: 16px 35px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 10;
    }

    .status-bar.pending {
      background: rgba(234, 179, 8, 0.1);
      border-top-color: rgba(234, 179, 8, 0.2);
    }

    .status-bar.rejected, .status-bar.expired {
      background: rgba(239, 68, 68, 0.1);
      border-top-color: rgba(239, 68, 68, 0.2);
    }

    .status-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .status-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: ${statusColor};
      box-shadow: 0 0 10px ${statusColor};
    }

    .status-text {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.15em;
      color: ${statusColor};
    }

    .status-icon {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 2px solid ${statusColor};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: bold;
      color: ${statusColor};
      background: rgba(0,0,0,0.3);
    }

    /* Icon styling */
    .icon {
      width: 14px;
      height: 14px;
      stroke: rgba(155,118,83,0.7);
      flex-shrink: 0;
    }

  </style>
</head>
<body>
  <div class="card">
    <!-- Header -->
    <div class="header">
      <div class="brand">
        <h1>EXOTIC CAR DETAILING STUDIO</h1>
        <p class="tagline">We Detail With Passion</p>
        <p class="subtitle">WARRANTY CARD</p>
      </div>
      <div class="logo">
        ${logoBase64 ? `<img src="${logoBase64}" alt="Logo" />` : '<span style="font-family: Cinzel; font-size: 24px; color: #9B7653; font-weight: 700;">E</span>'}
      </div>
    </div>

    <!-- Main Content -->
    <div class="content">
      <!-- Left Panel -->
      <div class="info-panel">
        <!-- Product Info -->
        <div class="info-section">
          <div class="info-label">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>Product Name</span>
          </div>
          <div class="info-value gold">${warranty.warranty_type}</div>
        </div>

        <!-- Owner & Vehicle Grid -->
        <div class="info-grid">
          <div class="info-section">
            <div class="info-label">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>Registered To</span>
            </div>
            <div class="info-value">${warranty.customer_name}</div>
          </div>

          <div class="info-section">
            <div class="info-label">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="4" y1="9" x2="20" y2="9"/>
                <line x1="4" y1="15" x2="20" y2="15"/>
                <line x1="10" y1="3" x2="8" y2="21"/>
                <line x1="16" y1="3" x2="14" y2="21"/>
              </svg>
              <span>VIN/Car Number</span>
            </div>
            <div class="info-value mono">${warranty.vin_number}</div>
          </div>

          <div class="info-section">
            <div class="info-label">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>Installed Date</span>
            </div>
            <div class="info-value mono">${formatDate(installDate)}</div>
          </div>

          <div class="info-section">
            <div class="info-label">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>Expires On</span>
            </div>
            <div class="info-value mono">${formatDate(expiresOn)}</div>
          </div>
        </div>

        <!-- Branch -->
        <div class="info-grid">
          <div class="info-section">
            <div class="info-label">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Branch</span>
            </div>
            <div class="info-value">${warranty.branch || 'N/A'}</div>
          </div>

          <div class="info-section">
            <div class="info-label">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>Warranty Period</span>
            </div>
            <div class="info-value">${warranty.warranty_years} Year${warranty.warranty_years > 1 ? 's' : ''}</div>
          </div>
        </div>
      </div>

      <!-- Right Panel - Car Display -->
      <div class="car-panel">
        <div class="car-placeholder">
          <div class="car-icon">🚗</div>
          <div class="car-name">${warranty.vehicle_make}</div>
          <div class="car-model">${warranty.vehicle_model} ${warranty.vehicle_year}</div>
        </div>
      </div>
    </div>

    <!-- Status Bar -->
    <div class="status-bar ${warranty.status === 'PENDING' ? 'pending' : ''} ${warranty.status === 'REJECTED' || isExpired ? 'rejected' : ''}">
      <div class="status-left">
        <div class="status-dot"></div>
        <span class="status-text">${statusText}</span>
      </div>
      <div class="status-icon">${statusIcon}</div>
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

  let browser;
  const tempDir = path.join(os.tmpdir(), 'warranty-pdf-' + Date.now());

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

    // 2. Try to load logo as base64
    let logoBase64 = '';
    const logoSearchPaths = [
      path.join(process.cwd(), 'public', 'Pdflogo.jpeg'),
      path.join(process.cwd(), 'public', 'logo.png'),
      path.join(process.cwd(), 'public', 'logo.svg'),
    ];

    for (const logoPath of logoSearchPaths) {
      try {
        if (fs.existsSync(logoPath)) {
          const logoBuffer = fs.readFileSync(logoPath);
          const ext = path.extname(logoPath).toLowerCase();
          const mimeType = ext === '.svg' ? 'image/svg+xml' : ext === '.png' ? 'image/png' : 'image/jpeg';
          logoBase64 = `data:${mimeType};base64,${logoBuffer.toString('base64')}`;
          console.log('✓ Logo loaded from:', logoPath);
          break;
        }
      } catch (err) {
        console.log('✗ Failed to load logo from:', logoPath);
      }
    }

    // 3. Generate HTML
    const htmlContent = getHtmlContent(warranty, logoBase64);

    // 4. Create temp directory and write HTML
    fs.mkdirSync(tempDir, { recursive: true });
    const tempHtmlPath = path.join(tempDir, 'warranty.html');
    fs.writeFileSync(tempHtmlPath, htmlContent);

    // 5. Launch Chrome
    browser = await puppeteer.launch({
      args: [...chrome.args, '--disable-web-security'],
      executablePath: await chrome.executablePath(),
      headless: true,
    });

    const page = await browser.newPage();

    // 6. Set viewport
    await page.setViewport({
      width: 900,
      height: 600,
      deviceScaleFactor: 2
    });

    // 7. Load HTML
    await page.setContent(htmlContent, {
      waitUntil: 'networkidle0',
      timeout: 15000
    });

    // 8. Wait for fonts
    await page.evaluateHandle('document.fonts.ready');
    await new Promise(r => setTimeout(r, 500));

    // 9. Generate PDF
    const pdfBuffer = await page.pdf({
      width: '900px',
      height: '600px',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    console.log('PDF generated, size:', pdfBuffer.length, 'bytes');

    // 10. Return PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Warranty-${warranty.vin_number}.pdf"`);
    res.send(pdfBuffer);

  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ error: error.message });
  } finally {
    if (browser) {
      await browser.close();
    }
    try {
      if (fs.existsSync(tempDir)) {
        fs.rmSync(tempDir, { recursive: true, force: true });
      }
    } catch (cleanupError) {
      console.error('Cleanup error:', cleanupError);
    }
  }
}
