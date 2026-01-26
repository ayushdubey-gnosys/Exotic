import { formatDateToDDMMYYYY } from './date-utils';

interface Warranty {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: number;
  vin_number: string;
  warranty_type: string;
  warranty_years: number;
  installation_date: string | Date;
  branch?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string | Date;
}

export function generateWarrantyCardHTML(warranty: Warranty, logoBase64: string): string {
  const statusConfig = {
    APPROVED: {
      color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      text: 'Warranty Approved',
      badge: '#10b981'
    },
    PENDING: {
      color: 'linear-gradient(135deg, #eab308 0%, #ea580c 100%)',
      text: 'Pending Approval',
      badge: '#eab308'
    },
    REJECTED: {
      color: 'linear-gradient(135deg, #ef4444 0%, #f43f5e 100%)',
      text: 'Warranty Rejected',
      badge: '#ef4444'
    }
  };

  const config = statusConfig[warranty.status];

  const installDate = formatDateToDDMMYYYY(warranty.installation_date);
  const expiryDate = (() => {
    const date = new Date(warranty.installation_date);
    date.setFullYear(date.getFullYear() + warranty.warranty_years);
    return formatDateToDDMMYYYY(date);
  })();

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Warranty Certificate - ${warranty.vin_number}</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #0a0f1a 0%, #1a1f2a 50%, #0a0f1a 100%);
      padding: 40px;
      min-height: 100vh;
    }

    .card {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
      background: linear-gradient(135deg, #0a0f1a 0%, #1a1f2a 50%, #0a0f1a 100%);
      border: 2px solid rgba(93, 195, 199, 0.3);
      border-radius: 24px;
      padding: 48px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(93, 195, 199, 0.1);
      overflow: hidden;
    }

    /* Decorative Background Elements */
    .bg-decoration {
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.1;
    }

    .bg-decoration-1 {
      top: -100px;
      right: -100px;
      background: #5dc3c7;
    }

    .bg-decoration-2 {
      bottom: -100px;
      left: -100px;
      background: #5dc3c7;
    }

    /* Holographic Grid */
    .grid-pattern {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(93, 195, 199, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(93, 195, 199, 0.05) 1px, transparent 1px);
      background-size: 50px 50px;
      opacity: 0.3;
    }

    /* Header Section */
    .header {
      position: relative;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .logo-container {
      width: 64px;
      height: 64px;
      background: ${config.color};
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    }

    .logo-container svg {
      width: 36px;
      height: 36px;
      fill: white;
    }

    .header-title h1 {
      font-size: 32px;
      font-weight: 700;
      color: white;
      margin-bottom: 4px;
    }

    .header-title p {
      font-size: 14px;
      color: #5dc3c7;
      font-weight: 500;
    }

    .status-badge {
      padding: 12px 24px;
      background: ${config.color};
      border-radius: 50px;
      color: white;
      font-weight: 700;
      font-size: 14px;
      box-shadow: 0 4px 12px ${config.badge}40;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Content Sections */
    .section {
      position: relative;
      z-index: 10;
      background: rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(93, 195, 199, 0.2);
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 20px;
    }

    .section-title {
      color: white;
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .section-title svg {
      width: 24px;
      height: 24px;
      fill: #5dc3c7;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    .info-grid-full {
      grid-column: span 2;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .info-label {
      color: #9ca3af;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-value {
      color: white;
      font-size: 16px;
      font-weight: 600;
    }

    .info-value-highlight {
      color: #5dc3c7;
      font-family: 'Courier New', monospace;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    /* Warranty Details Section */
    .warranty-details {
      background: linear-gradient(90deg, rgba(93, 195, 199, 0.1) 0%, transparent 100%);
      border: 1px solid rgba(93, 195, 199, 0.3);
    }

    .warranty-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .warranty-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .warranty-icon {
      width: 40px;
      height: 40px;
      background: rgba(93, 195, 199, 0.2);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .warranty-icon svg {
      width: 20px;
      height: 20px;
      fill: #5dc3c7;
    }

    /* Duration Badge */
    .duration-badge {
      position: relative;
      z-index: 10;
      margin-top: 24px;
      text-align: center;
    }

    .duration-badge-inner {
      display: inline-block;
      padding: 16px 48px;
      background: linear-gradient(135deg, #5dc3c7 0%, #4a9fa3 100%);
      border-radius: 50px;
      box-shadow: 0 8px 24px rgba(93, 195, 199, 0.4);
    }

    .duration-badge-text {
      color: white;
      font-size: 28px;
      font-weight: 700;
    }

    /* SVG Icons */
    .icon-shield {
      width: 24px;
      height: 24px;
    }
  </style>
</head>
<body>
  <div class="card">
    <!-- Background Decorations -->
    <div class="bg-decoration bg-decoration-1"></div>
    <div class="bg-decoration bg-decoration-2"></div>
    <div class="grid-pattern"></div>

    <!-- Header -->
    <div class="header">
      <div class="header-left">
        <div class="logo-container">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="white"/>
          </svg>
        </div>
        <div class="header-title">
          <h1>Premium Warranty</h1>
          <p>Paint Protection Film</p>
        </div>
      </div>
      <div class="status-badge">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 20px; height: 20px;">
          <circle cx="12" cy="12" r="10" fill="white"/>
          <path d="M9 12L11 14L15 10" stroke="${config.badge}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${config.text}
      </div>
    </div>

    <!-- Vehicle Information -->
    <div class="section">
      <div class="section-title">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 17H4C3.44772 17 3 16.5523 3 16V12L5.4 6.8C5.73137 6.29987 6.30365 6 6.92 6H17.08C17.6964 6 18.2686 6.29987 18.6 6.8L21 12V16C21 16.5523 20.5523 17 20 17H19M5 17C5 18.1046 5.89543 19 7 19C8.10457 19 9 18.1046 9 17M5 17C5 15.8954 5.89543 15 7 15C8.10457 15 9 15.8954 9 17M19 17C19 18.1046 18.1046 19 17 19C15.8954 19 15 18.1046 15 17M19 17C19 15.8954 18.1046 15 17 15C15.8954 15 15 15.8954 15 17M9 17H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Vehicle Details
      </div>
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Make & Model</div>
          <div class="info-value">${warranty.vehicle_make} ${warranty.vehicle_model}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Year</div>
          <div class="info-value">${warranty.vehicle_year}</div>
        </div>
        <div class="info-item">
          <div class="info-label">VIN/Car Number</div>
          <div class="info-value-highlight">${warranty.vin_number}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Branch</div>
          <div class="info-value">${warranty.branch || 'N/A'}</div>
        </div>
      </div>
    </div>

    <!-- Customer Information -->
    <div class="section">
      <div class="section-title">Customer Information</div>
      <div class="info-grid">
        <div class="info-item">
          <div class="info-label">Name</div>
          <div class="info-value">${warranty.customer_name}</div>
        </div>
        <div class="info-item">
          <div class="info-label">Phone</div>
          <div class="info-value">${warranty.customer_phone}</div>
        </div>
        <div class="info-item info-grid-full">
          <div class="info-label">Email</div>
          <div class="info-value">${warranty.customer_email}</div>
        </div>
      </div>
    </div>

    <!-- Warranty Details -->
    <div class="section warranty-details">
      <div class="warranty-grid">
        <div class="warranty-item">
          <div class="warranty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="info-item">
            <div class="info-label">Product Name</div>
            <div class="info-value">${warranty.warranty_type}</div>
          </div>
        </div>
        <div class="warranty-item">
          <div class="warranty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="info-item">
            <div class="info-label">Installation Date</div>
            <div class="info-value">${installDate}</div>
          </div>
        </div>
        <div class="warranty-item">
          <div class="warranty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="info-item">
            <div class="info-label">Valid Until</div>
            <div class="info-value">${expiryDate}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Duration Badge -->
    <div class="duration-badge">
      <div class="duration-badge-inner">
        <div class="duration-badge-text">
          ${warranty.warranty_years} Year${warranty.warranty_years > 1 ? 's' : ''} Coverage
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}
