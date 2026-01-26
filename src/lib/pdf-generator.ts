import jsPDF from 'jspdf';
import { formatDateToCardFormat } from './date-utils';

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

/**
 * Generates a warranty certificate PDF matching the WarrantyCard3D design
 * using client-side jsPDF (no server/puppeteer required)
 */
export async function generateWarrantyPDF(warranty: Warranty, logoBase64?: string): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  // --- Exact Brand Colors from Reference Image ---
  const colors = {
    bg: [255, 255, 255],        // #FFF (White Page Background)
    cardBg: [0, 0, 0],          // #000000 (Pure Black Card Background)
    gold: [155, 118, 83],       // #9B7653 (Brand Gold)
    bronze: [139, 111, 71],     // #8B6F47 (Brand Bronze)
    labelGray: [160, 160, 160], // Lighter gray for better visibility
    white: [255, 255, 255],

    // Status Colors
    emerald: [52, 211, 153],    // #34d399 (emerald-400 - Active)
    red: [239, 68, 68],         // #ef4444 (red-500 - Rejected)
    redLight: [248, 113, 113],  // #f87171 (red-400 - Expired)
    yellow: [234, 179, 8]       // #eab308 (yellow-500 - Pending)
  };

  // --- Status Logic ---
  const installDateObj = new Date(warranty.installation_date);
  const expiryDateObj = new Date(installDateObj);
  expiryDateObj.setFullYear(expiryDateObj.getFullYear() + warranty.warranty_years);

  const now = new Date();
  const isExpired = now > expiryDateObj;

  // Default: PENDING
  let statusConfig = {
    text: 'PENDING APPROVAL',
    color: colors.yellow
  };

  if (warranty.status === 'REJECTED') {
    statusConfig = {
      text: 'WARRANTY REJECTED',
      color: colors.red
    };
  } else if (warranty.status === 'APPROVED') {
    if (isExpired) {
      statusConfig = {
        text: 'WARRANTY EXPIRED',
        color: colors.redLight
      };
    } else {
      statusConfig = {
        text: 'ACTIVE WARRANTY',
        color: colors.emerald
      };
    }
  }

  // --- 1. Page Background ---
  doc.setFillColor(colors.bg[0], colors.bg[1], colors.bg[2]);
  doc.rect(0, 0, 210, 297, 'F');

  // --- 2. Card Container ---
  const pageCenter = 105;
  const cardWidth = 175;
  const cardHeight = 135;
  const margin = (210 - cardWidth) / 2;
  const cardY = 55;
  const cornerRadius = 6.35;

  // Card Background
  doc.setFillColor(colors.cardBg[0], colors.cardBg[1], colors.cardBg[2]);
  doc.setDrawColor(colors.bronze[0], colors.bronze[1], colors.bronze[2]);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, cardY, cardWidth, cardHeight, cornerRadius, cornerRadius, 'FD');

  // Background Glows
  doc.setFillColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.circle(margin + cardWidth + 10, cardY - 10, 50, 'F');
  doc.circle(margin - 10, cardY + cardHeight + 10, 50, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // --- 3. Header Section ---
  const headerPadding = 8.5;
  const headerY = cardY + 16;

  // Title
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
  doc.text('EXOTIC CAR DETAILING STUDIO', margin + headerPadding, headerY);

  // Tagline
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.text('We Detail With Passion', margin + headerPadding, headerY + 4);

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.setCharSpace(1.5);
  doc.text('WARRANTY CARD', margin + headerPadding, headerY + 8);
  doc.setCharSpace(0);

  // Logo Circle
  const logoSize = 8.5;
  const logoX = margin + cardWidth - headerPadding - logoSize;
  const logoY = headerY - 3;

  doc.setFillColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.05 }));
  doc.circle(logoX, logoY, logoSize, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  doc.setDrawColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.setLineWidth(0.3);
  doc.circle(logoX, logoY, logoSize, 'S');
  doc.setGState(new doc.GState({ opacity: 1 }));

  if (logoBase64) {
    try {
      const imgSize = logoSize * 1.4;
      doc.addImage(
        logoBase64,
        'JPEG',
        logoX - (imgSize / 2),
        logoY - (imgSize / 2),
        imgSize,
        imgSize
      );
    } catch (error) {
      doc.setFont('times', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
      doc.text('E', logoX, logoY + 1, { align: 'center' });
    }
  } else {
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
    doc.text('E', logoX, logoY + 1, { align: 'center' });
  }

  // Header Divider Line
  const dividerY = headerY + 10;
  doc.setDrawColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.05 }));
  doc.setLineWidth(0.2);
  doc.line(margin + headerPadding, dividerY, margin + cardWidth - headerPadding, dividerY);
  doc.setGState(new doc.GState({ opacity: 1 }));

  // --- 4. Details Grid ---
  const gridStartY = dividerY + 14;
  const gridPadding = 10;
  const col1X = margin + gridPadding;
  const col2X = margin + (cardWidth / 2) + 4;
  const rowGap = 16;

  // Helper function to draw detail field
  const drawDetailField = (
    label: string,
    value: string,
    x: number,
    y: number,
    options: { gold?: boolean; mono?: boolean; semibold?: boolean } = {}
  ) => {
    // Label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(colors.labelGray[0], colors.labelGray[1], colors.labelGray[2]);
    doc.setGState(new doc.GState({ opacity: 0.6 }));
    doc.text(label.toUpperCase(), x, y);
    doc.setGState(new doc.GState({ opacity: 1 }));

    // Value
    if (options.mono) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(10);
    } else if (options.gold) {
      doc.setFont('times', 'bold');
      doc.setFontSize(11.5);
    } else {
      doc.setFont('helvetica', options.semibold ? 'bold' : 'normal');
      doc.setFontSize(11.5);
    }

    if (options.gold) {
      doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
    } else {
      doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    }

    // Truncate long values
    let displayValue = value;
    const maxLength = options.mono ? 20 : 25;
    if (displayValue.length > maxLength) {
      displayValue = displayValue.substring(0, maxLength - 3) + '...';
    }

    doc.text(displayValue, x, y + 6.5);
  };

  // Row 1: Product Name | Registered To
  let currentRow = gridStartY;
  drawDetailField('Product Name', warranty.warranty_type, col1X, currentRow, { gold: true });
  drawDetailField('Registered To', warranty.customer_name, col2X, currentRow, { semibold: true });

  // Row 2: Vehicle | VIN/Car Number
  currentRow += rowGap;
  drawDetailField('Vehicle', `${warranty.vehicle_make} ${warranty.vehicle_model}`, col1X, currentRow, { semibold: true });
  drawDetailField('VIN/Car Number', warranty.vin_number.toUpperCase(), col2X, currentRow, { mono: true });

  // Row 3: Installed Date | Expires On
  currentRow += rowGap;
  drawDetailField('Installed Date', formatDateToCardFormat(installDateObj), col1X, currentRow, { mono: true });
  drawDetailField('Expires On', formatDateToCardFormat(expiryDateObj), col2X, currentRow, { mono: true });

  // Row 4: Branch | Warranty Period
  currentRow += rowGap;
  drawDetailField('Branch', warranty.branch || 'N/A', col1X, currentRow, {});
  drawDetailField('Warranty Period', `${warranty.warranty_years} Year${warranty.warranty_years > 1 ? 's' : ''}`, col2X, currentRow, { semibold: true });

  // --- 5. Footer Status Bar ---
  const footerHeight = 15;
  const footerY = cardY + cardHeight - footerHeight;

  // Footer Background
  doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.rect(margin, footerY, cardWidth, footerHeight, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Footer Top Border
  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.setLineWidth(0.3);
  doc.line(margin, footerY, margin + cardWidth, footerY);
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Status Dot
  const footerLeftX = margin + gridPadding;
  const footerCenterY = footerY + (footerHeight / 2) + 1.5;
  const pingX = footerLeftX + 1.5;
  const pingY = footerCenterY - 0.5;
  doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.circle(pingX, pingY, 1.5, 'F');

  // Status Text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setCharSpace(0.8);
  doc.text(statusConfig.text, pingX + 4, footerCenterY);
  doc.setCharSpace(0);

  // Status Icon Circle
  const iconSize = 4;
  const iconX = margin + cardWidth - gridPadding - iconSize - 1;
  const iconY = footerCenterY - 1;

  doc.setFillColor(0, 0, 0);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.circle(iconX, iconY, iconSize, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.setLineWidth(0.3);
  doc.circle(iconX, iconY, iconSize, 'S');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Draw status icon as vector graphics
  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setLineWidth(0.6);

  if (warranty.status === 'APPROVED' && !isExpired) {
    // Checkmark icon
    doc.line(iconX - 1.5, iconY, iconX - 0.3, iconY + 1.5);
    doc.line(iconX - 0.3, iconY + 1.5, iconX + 2, iconY - 1.2);
  } else if (warranty.status === 'REJECTED') {
    // X icon
    doc.line(iconX - 1.5, iconY - 1.5, iconX + 1.5, iconY + 1.5);
    doc.line(iconX + 1.5, iconY - 1.5, iconX - 1.5, iconY + 1.5);
  } else if (isExpired) {
    // Exclamation mark icon
    doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
    doc.line(iconX, iconY - 2, iconX, iconY + 0.5);
    doc.circle(iconX, iconY + 1.8, 0.5, 'F');
  } else {
    // Clock icon (pending)
    doc.circle(iconX, iconY, 2, 'S');
    doc.line(iconX, iconY - 1.2, iconX, iconY);
    doc.line(iconX, iconY, iconX + 1, iconY + 0.5);
  }

  // --- 6. Page Footer ---
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 100, 100);
  const pageFooterY = cardY + cardHeight + 12;
  doc.text('Official Warranty Certificate | Exotic Car Detailing Studio', pageCenter, pageFooterY, { align: 'center' });
  doc.setFontSize(6);
  doc.setTextColor(80, 80, 80);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-GB')}`, pageCenter, pageFooterY + 4, { align: 'center' });

  return doc;
}

/**
 * Downloads a warranty PDF with optional logo
 */
export async function downloadWarrantyPDF(warranty: Warranty, logoBase64?: string, filename?: string): Promise<void> {
  const pdf = await generateWarrantyPDF(warranty, logoBase64);
  const defaultFilename = `Warranty_${warranty.vin_number}_${warranty.id.substring(0, 8)}.pdf`;
  pdf.save(filename || defaultFilename);
}

/**
 * Gets the PDF as a blob for uploading or displaying
 */
export async function getWarrantyPDFBlob(warranty: Warranty, logoBase64?: string): Promise<Blob> {
  const pdf = await generateWarrantyPDF(warranty, logoBase64);
  return pdf.output('blob');
}

/**
 * Helper function to load logo from public folder and convert to base64
 */
export async function loadLogoAsBase64(logoPath: string = '/Pdflogo.jpeg'): Promise<string> {
  try {
    const response = await fetch(logoPath);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Failed to load logo:', error);
    return '';
  }
}
