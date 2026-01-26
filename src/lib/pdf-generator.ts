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
 * Generates a warranty certificate PDF matching the WarrantyCard3D design pixel-by-pixel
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
    bg: [255, 255, 255],        // #FFF (White Page Background - no black outside card)
    cardBg: [0, 0, 0],          // #000000 (Pure Black Card Background)
    gold: [155, 118, 83],       // #9B7653 (Brand Gold)
    bronze: [139, 111, 71],     // #8B6F47 (Brand Bronze)
    labelGray: [160, 160, 160], // Lighter gray for better visibility
    white: [255, 255, 255],

    // Status Colors (exact match)
    emerald: [52, 211, 153],    // #34d399 (emerald-400 - Active)
    red: [239, 68, 68],         // #ef4444 (red-500 - Rejected)
    redLight: [248, 113, 113],  // #f87171 (red-400 - Expired)
    yellow: [234, 179, 8]       // #eab308 (yellow-500 - Pending)
  };

  // --- Status Logic (matching WarrantyCard3D exactly) ---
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

  // --- 1. Page Background (White - no background outside card) ---
  doc.setFillColor(colors.bg[0], colors.bg[1], colors.bg[2]);
  doc.rect(0, 0, 210, 297, 'F');

  // --- 2. Card Container (max-w-2xl = 672px ≈ 178mm) ---
  const pageCenter = 105; // A4 width center
  const cardWidth = 168; // Increased width for better proportions
  const cardHeight = 125; // Increased height
  const margin = (210 - cardWidth) / 2; // Center horizontally
  const cardY = 50; // Top position
  const cornerRadius = 6.35; // 24px ≈ 6.35mm

  // Card Background (Pure Black #000000)
  doc.setFillColor(colors.cardBg[0], colors.cardBg[1], colors.cardBg[2]);
  doc.setDrawColor(colors.bronze[0], colors.bronze[1], colors.bronze[2]);
  doc.setLineWidth(0.4); // Slightly thicker border
  doc.roundedRect(margin, cardY, cardWidth, cardHeight, cornerRadius, cornerRadius, 'FD');

  // Background Glows (Top Right & Bottom Left)
  doc.setFillColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.circle(margin + cardWidth + 10, cardY - 10, 50, 'F'); // Top right glow
  doc.circle(margin - 10, cardY + cardHeight + 10, 50, 'F'); // Bottom left glow
  doc.setGState(new doc.GState({ opacity: 1 }));

  // --- 3. Header Section ---
  const headerPadding = 8.5; // 32px ≈ 8.5mm
  const headerY = cardY + 16; // Vertical center of header area

  // Title "EXOTIC CAR DETAILING STUDIO" (Cinzel, 20px bold, ALL CAPS)
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
  doc.text('EXOTIC CAR DETAILING STUDIO', margin + headerPadding, headerY);

  // Tagline "We Detail With Passion" (9px, gold, elegant)
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.text('We Detail With Passion', margin + headerPadding, headerY + 4);

  // Subtitle "Warranty Card" (10px, uppercase, gold, letter-spacing: 0.2em)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
  doc.setCharSpace(1.5);
  doc.text('WARRANTY CARD', margin + headerPadding, headerY + 8);
  doc.setCharSpace(0);

  // Logo Circle (64px ≈ 17mm diameter)
  const logoSize = 8.5; // radius
  const logoX = margin + cardWidth - headerPadding - logoSize;
  const logoY = headerY - 3;

  // Logo background circle
  doc.setFillColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.05 }));
  doc.circle(logoX, logoY, logoSize, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Logo border
  doc.setDrawColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.setLineWidth(0.3);
  doc.circle(logoX, logoY, logoSize, 'S');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Embed actual logo if provided
  if (logoBase64) {
    try {
      const imgSize = logoSize * 1.4; // Slightly smaller than circle
      doc.addImage(
        logoBase64,
        'JPEG',
        logoX - (imgSize / 2),
        logoY - (imgSize / 2),
        imgSize,
        imgSize
      );
    } catch (error) {
      // Fallback to "E" if image fails
      doc.setFont('times', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
      doc.text('E', logoX, logoY + 1, { align: 'center' });
    }
  } else {
    // Fallback placeholder
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(colors.gold[0], colors.gold[1], colors.gold[2]);
    doc.text('E', logoX, logoY + 1, { align: 'center' });
  }

  // Header Divider Line (border-b border-white/5)
  const dividerY = headerY + 10;
  doc.setDrawColor(255, 255, 255);
  doc.setGState(new doc.GState({ opacity: 0.05 }));
  doc.setLineWidth(0.2);
  doc.line(margin + headerPadding, dividerY, margin + cardWidth - headerPadding, dividerY);
  doc.setGState(new doc.GState({ opacity: 1 }));

  // --- 4. Details Grid (2 Columns x 3 Rows, gap-y-8 gap-x-8 = 32px ≈ 8.5mm) ---
  const gridStartY = dividerY + 12; // padding: 32px from divider
  const gridPadding = 8.5; // 32px
  const col1X = margin + gridPadding;
  const col2X = margin + (cardWidth / 2) + 2; // Split into 2 equal columns
  const rowGap = 13; // 32px vertical gap between rows

  // Helper function to draw icons as vector graphics (matching lucide-react icons exactly)
  const drawIcon = (iconType: string, x: number, y: number) => {
    const iconSize = 3.5; // Even larger icon size in mm
    doc.setDrawColor(colors.labelGray[0], colors.labelGray[1], colors.labelGray[2]);
    doc.setGState(new doc.GState({ opacity: 0.7 })); // More visible (was 0.6)
    doc.setLineWidth(0.35); // Much thicker lines for visibility

    switch (iconType) {
      case 'shield': // ShieldCheck icon
        // Shield outline
        doc.line(x + iconSize/2, y - iconSize*0.4, x + iconSize/2, y + iconSize*0.4);
        doc.lines([[iconSize*0.3, iconSize*0.2], [0, iconSize*0.4], [-iconSize*0.3, iconSize*0.2]], x + iconSize/2, y - iconSize*0.4);
        // Small checkmark inside
        doc.line(x + iconSize*0.3, y, x + iconSize*0.45, y + iconSize*0.15);
        doc.line(x + iconSize*0.45, y + iconSize*0.15, x + iconSize*0.7, y - iconSize*0.2);
        break;

      case 'user': // User icon
        // Head (circle)
        doc.circle(x + iconSize/2, y - iconSize*0.2, iconSize*0.25, 'S');
        // Body (arc/curve)
        doc.ellipse(x + iconSize/2, y + iconSize*0.3, iconSize*0.4, iconSize*0.3, 'S');
        break;

      case 'car': // Car icon
        // Car body outline
        doc.rect(x + iconSize*0.1, y, iconSize*0.8, iconSize*0.4, 'S');
        // Wheels (small circles)
        doc.circle(x + iconSize*0.25, y + iconSize*0.4, iconSize*0.15, 'S');
        doc.circle(x + iconSize*0.75, y + iconSize*0.4, iconSize*0.15, 'S');
        break;

      case 'hash': // Hash icon
        // Vertical lines
        doc.line(x + iconSize*0.3, y - iconSize*0.3, x + iconSize*0.25, y + iconSize*0.5);
        doc.line(x + iconSize*0.6, y - iconSize*0.3, x + iconSize*0.55, y + iconSize*0.5);
        // Horizontal lines
        doc.line(x + iconSize*0.1, y, x + iconSize*0.8, y);
        doc.line(x + iconSize*0.15, y + iconSize*0.3, x + iconSize*0.85, y + iconSize*0.3);
        break;

      case 'calendar': // Calendar icon
        // Calendar outline
        doc.rect(x + iconSize*0.1, y - iconSize*0.1, iconSize*0.8, iconSize*0.7, 'S');
        // Top binding
        doc.line(x + iconSize*0.3, y - iconSize*0.1, x + iconSize*0.3, y - iconSize*0.3);
        doc.line(x + iconSize*0.7, y - iconSize*0.1, x + iconSize*0.7, y - iconSize*0.3);
        // Header line
        doc.line(x + iconSize*0.1, y + iconSize*0.1, x + iconSize*0.9, y + iconSize*0.1);
        break;

      case 'mappin': // MapPin icon
        // Pin drop shape (teardrop)
        doc.circle(x + iconSize/2, y, iconSize*0.3, 'S');
        // Pin point (triangle below)
        doc.line(x + iconSize*0.25, y + iconSize*0.15, x + iconSize/2, y + iconSize*0.5);
        doc.line(x + iconSize*0.75, y + iconSize*0.15, x + iconSize/2, y + iconSize*0.5);
        // Small dot in center
        doc.circle(x + iconSize/2, y, iconSize*0.1, 'F');
        break;
    }

    doc.setGState(new doc.GState({ opacity: 1 }));
  };

  // Helper function to draw detail field (matching WarrantyCard3D exactly)
  const drawDetailField = (
    label: string,
    value: string,
    x: number,
    y: number,
    iconType: string,
    options: { gold?: boolean; mono?: boolean; semibold?: boolean } = {}
  ) => {
    // Draw icon (vector graphic)
    drawIcon(iconType, x, y - 1.8);

    // Label text (10px uppercase tracking-widest semibold)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(colors.labelGray[0], colors.labelGray[1], colors.labelGray[2]);
    doc.setGState(new doc.GState({ opacity: 0.6 }));
    doc.text(label.toUpperCase(), x + 5, y); // Increased spacing from 4 to 5
    doc.setGState(new doc.GState({ opacity: 1 }));

    // Value (18px for most, 16px for VIN)
    if (options.mono) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(10); // 16px for VIN
    } else if (options.gold) {
      doc.setFont('times', 'bold');
      doc.setFontSize(11.5); // 18px, bold for warranty type
    } else {
      doc.setFont('helvetica', options.semibold ? 'bold' : 'normal');
      doc.setFontSize(11.5); // 18px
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

    doc.text(displayValue, x, y + 5.5);
  };

  // Row 1: Product Name | Registered To
  let currentRow = gridStartY;
  drawDetailField('Product Name', warranty.warranty_type, col1X, currentRow, 'shield', { gold: true });
  drawDetailField('Registered To', warranty.customer_name, col2X, currentRow, 'user', { semibold: true });

  // Row 2: Vehicle | VIN/Car Number
  currentRow += rowGap;
  drawDetailField(
    'Vehicle',
    `${warranty.vehicle_make} ${warranty.vehicle_model}`,
    col1X,
    currentRow,
    'car',
    { semibold: true }
  );
  drawDetailField('VIN/Car Number', warranty.vin_number.toUpperCase(), col2X, currentRow, 'hash', { mono: true });

  // Row 3: Installed Date | Expires On
  currentRow += rowGap;
  drawDetailField('Installed Date', formatDateToCardFormat(installDateObj), col1X, currentRow, 'calendar', { mono: true });
  drawDetailField('Expires On', formatDateToCardFormat(expiryDateObj), col2X, currentRow, 'calendar', { mono: true });

  // Row 4: Branch
  currentRow += rowGap;
  drawDetailField('Branch', warranty.branch || 'N/A', col1X, currentRow, 'mappin', {});

  // --- 5. Footer Status Bar (matching WarrantyCard3D exactly) ---
  const footerHeight = 13; // py-5 ≈ 20px ≈ 5.3mm
  const footerY = cardY + cardHeight - footerHeight;

  // Footer Background (status color at 10% opacity)
  doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.1 }));
  doc.rect(margin, footerY, cardWidth, footerHeight, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Footer Top Border (border-t with status color at 20% opacity)
  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.setLineWidth(0.3);
  doc.line(margin, footerY, margin + cardWidth, footerY);
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Left Side: Ping Dot + Status Text
  const footerLeftX = margin + gridPadding;
  const footerCenterY = footerY + (footerHeight / 2) + 1.5;

  // Ping Dot (12px circle)
  const pingX = footerLeftX + 1.5;
  const pingY = footerCenterY - 0.5;
  doc.setFillColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.circle(pingX, pingY, 1.5, 'F');

  // Status Text (14px bold, letter-spacing: 0.1em)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setCharSpace(0.8);
  doc.text(statusConfig.text, pingX + 4, footerCenterY);
  doc.setCharSpace(0);

  // Right Side: Status Icon Circle
  const iconSize = 4; // 20px icon in a circular container
  const iconX = margin + cardWidth - gridPadding - iconSize - 1;
  const iconY = footerCenterY - 1;

  // Icon circle background (bg-black/20)
  doc.setFillColor(0, 0, 0);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.circle(iconX, iconY, iconSize, 'F');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Icon circle border
  doc.setDrawColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  doc.setGState(new doc.GState({ opacity: 0.2 }));
  doc.setLineWidth(0.3);
  doc.circle(iconX, iconY, iconSize, 'S');
  doc.setGState(new doc.GState({ opacity: 1 }));

  // Icon placeholder (simple checkmark/cross/clock representation)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(statusConfig.color[0], statusConfig.color[1], statusConfig.color[2]);
  const iconChar = warranty.status === 'APPROVED' && !isExpired ? '✓' :
                   warranty.status === 'REJECTED' ? '✗' :
                   isExpired ? '!' : '⏱';
  doc.text(iconChar, iconX, iconY + 1, { align: 'center' });

  // --- 6. Page Footer (Optional metadata) ---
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