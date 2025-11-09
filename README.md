# Exotic Car Detailing Studio

A premium car detailing website built with React, TypeScript, Vite, and Tailwind CSS. Features fully functional forms with Google Sheets integration via Vercel serverless functions.

## Features

- Modern, responsive UI with beautiful animations
- Full form validation with Zod schemas
- Input sanitization with DOMPurify
- Google Sheets integration for form submissions
- Booking modal system
- Newsletter subscription
- Contact form
- Studio locator with search functionality
- Accessible navigation with keyboard support
- Security headers and CSP
- Rate limiting on API endpoints

## Tech Stack

- **Frontend:** React 19.2.0, TypeScript
- **Build Tool:** Vite 6.2.0
- **Styling:** Tailwind CSS (PostCSS)
- **Routing:** React Router DOM 7.9.5
- **Animations:** Framer Motion 12.23.24, React Spring
- **Form Management:** React Hook Form with Zod validation
- **Security:** DOMPurify for input sanitization
- **Backend:** Vercel Serverless Functions
- **Database:** Google Sheets API

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Google Cloud account for Sheets API
- Vercel account for deployment

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ExoticCars
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure Google Sheets (see Google Sheets Setup below)

5. Run development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Google Sheets Setup

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the Google Sheets API

### 2. Create Service Account

1. Go to "IAM & Admin" > "Service Accounts"
2. Click "Create Service Account"
3. Give it a name (e.g., "ExoticCars Form Handler")
4. Click "Create and Continue"
5. Skip granting roles (not needed)
6. Click "Done"

### 3. Generate Key File

1. Click on your service account
2. Go to "Keys" tab
3. Click "Add Key" > "Create new key"
4. Choose JSON format
5. Download the key file

### 4. Create Your Google Sheet

1. Create a new Google Sheet
2. Create three sheets within the spreadsheet:
   - **Contact** - Headers: `Timestamp | Name | Email | Phone | Service | Message | Type`
   - **Newsletter** - Headers: `Timestamp | Email | Type`
   - **Bookings** - Headers: `Timestamp | Name | Email | Phone | Service | Preferred Date | Preferred Time | Car Make | Car Model | Message | Type`

3. Share the spreadsheet with your service account email (found in the JSON key file)
4. Give it "Editor" permissions

### 5. Configure Environment Variables

Copy values from your service account JSON file to `.env`:

```env
GOOGLE_SHEET_ID=<your-sheet-id-from-url>
GOOGLE_SERVICE_ACCOUNT_EMAIL=<client_email from JSON>
GOOGLE_PRIVATE_KEY="<private_key from JSON>"
```

**Note:** The private_key should include the full key with `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`

## Deployment to Vercel

### 1. Install Vercel CLI (Optional)

```bash
npm i -g vercel
```

### 2. Deploy via Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "New Project"
4. Import your repository
5. Configure environment variables in Vercel dashboard:
   - Add `GOOGLE_SHEET_ID`
   - Add `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - Add `GOOGLE_PRIVATE_KEY` (paste the entire key)
6. Click "Deploy"

### 3. Deploy via CLI

```bash
vercel
```

Follow the prompts and add environment variables when asked.

## Scripts

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm run preview      # Preview production build locally
```

## Project Structure

```
ExoticCars/
├── api/                      # Vercel serverless functions
│   ├── _lib/
│   │   └── googleSheets.ts  # Google Sheets helper
│   ├── contact.ts           # Contact form endpoint
│   ├── newsletter.ts        # Newsletter endpoint
│   └── booking.ts           # Booking form endpoint
├── components/              # React components
│   ├── BookingForm.tsx
│   ├── BookingModalManager.tsx
│   ├── Contact.tsx
│   ├── Modal.tsx
│   ├── Newsletter.tsx
│   ├── StudioLocator.tsx
│   └── ...
├── contexts/                # React contexts
│   └── BookingModalContext.tsx
├── pages/                   # Page components
│   ├── HomePage.tsx
│   ├── ServicesPage.tsx
│   └── ...
├── src/
│   └── index.css           # Tailwind CSS entry point
├── public/                  # Static assets
├── .env.example            # Environment variables template
├── vercel.json             # Vercel configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## Security Features

### Input Validation

- All forms use Zod schemas for validation
- Input sanitization with DOMPurify
- Email format validation
- Phone number pattern matching
- Character limits on all fields

### API Security

- Rate limiting (5 requests per 15 min for most endpoints)
- CORS headers configured
- Request validation
- Type checking
- Error handling

### Security Headers

Configured in `vercel.json`:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Content Security Policy (CSP)
- Referrer-Policy
- Permissions-Policy

## Forms

### Contact Form
- Full name validation
- Email validation
- Phone number validation
- Service selection
- Message field
- Loading states
- Success/error notifications

### Newsletter Form
- Email validation
- Loading states
- Success/error notifications
- Rate limiting (3 requests per 15 min)

### Booking Form (Modal)
- All contact form fields
- Preferred date/time selection
- Car make/model fields
- Optional message
- Pre-selected service option
- Accessible modal with ESC key support

## Accessibility

- Keyboard navigation support
- ARIA labels and roles
- Focus management
- Screen reader friendly
- Accessible dropdown menus
- Modal focus trapping

## Troubleshooting

### Build Errors

If you encounter Tailwind CSS build errors:
```bash
npm install -D @tailwindcss/postcss
```

### Forms Not Submitting

1. Check console for errors
2. Verify environment variables in Vercel dashboard
3. Check Google Sheets permissions
4. Verify service account email has Editor access to sheet

### Rate Limiting

If getting 429 errors, wait 15 minutes or adjust rate limits in API functions.

## License

This project is private and proprietary.
