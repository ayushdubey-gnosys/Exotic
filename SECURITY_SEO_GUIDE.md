# Security, Audit Logging & SEO Implementation Guide

This document outlines the security features, audit logging system, and SEO implementation for Exotic Car Detailing Studio.

## 🔒 Security Features

### 1. Security Headers (`vercel.json`)

All routes are protected with comprehensive security headers:

- **Content-Security-Policy (CSP)**: Prevents XSS attacks by controlling resource loading
- **X-Content-Type-Options**: Prevents MIME-type sniffing
- **X-Frame-Options**: Prevents clickjacking attacks
- **X-XSS-Protection**: Browser-level XSS protection
- **Referrer-Policy**: Controls referrer information
- **Permissions-Policy**: Disables unused browser features (camera, microphone, geolocation)

### 2. Input Sanitization

All user inputs are sanitized using **DOMPurify** in:
- `components/Contact.tsx`
- `components/BookingForm.tsx`
- All API routes

### 3. Form Validation

Using **Zod** schema validation:
```typescript
const contactSchema = z.object({
  name: z.string().min(2).max(100).regex(/^[a-zA-Z\s]+$/),
  email: z.string().email().max(100),
  phone: z.string().regex(/^[\d\s\-\+\(\)]{10,}$/),
  // ...
});
```

### 4. Rate Limiting

API routes include rate limiting to prevent abuse (see `api/contact.ts`, `api/booking.ts`).

---

## 📊 Audit Logging System

### Logger Utility (`utils/logger.ts`)

Comprehensive logging system for monitoring and security:

#### Usage in API Routes:

```typescript
import { logger } from '../utils/logger';

export default async function handler(req: Request) {
  const startTime = Date.now();

  try {
    // Your API logic here
    const response = { success: true };

    // Log successful request
    logger.logAPIRequest(
      '/api/contact',
      req.method,
      200,
      Date.now() - startTime,
      req,
      { formType: 'contact' }
    );

    return new Response(JSON.stringify(response), { status: 200 });

  } catch (error) {
    // Log error
    logger.logError(
      error as Error,
      'Contact API Handler',
      req,
      { endpoint: '/api/contact' }
    );

    return new Response(JSON.stringify({ error: 'Failed' }), { status: 500 });
  }
}
```

#### Available Logging Methods:

| Method | Purpose | Example |
|--------|---------|---------|
| `logAPIRequest()` | Log API requests with timing | Request duration, status codes |
| `logFormSubmission()` | Log form submissions | Contact, booking, newsletter forms |
| `logRateLimitExceeded()` | Log rate limit violations | Security monitoring |
| `logValidationError()` | Log validation failures | Input validation errors |
| `logSecurityViolation()` | Log security issues | Suspicious activity |
| `logError()` | Log general errors | Exception handling |

#### Log Entry Structure:

```typescript
{
  timestamp: "2025-01-09T14:30:00.000Z",
  level: "INFO" | "WARN" | "ERROR" | "SECURITY",
  eventType: "API_REQUEST" | "FORM_SUBMISSION" | ...,
  message: "POST /api/contact - 200 (45ms)",
  metadata: { /* sanitized data */ },
  ip: "192.168.1.1",
  userAgent: "Mozilla/5.0..."
}
```

#### Security Features:

- **Automatic PII Redaction**: Passwords, tokens, API keys automatically redacted
- **IP Address Logging**: Tracks request origin
- **User Agent Logging**: Browser/device information
- **Timestamp**: ISO 8601 format
- **Environment Awareness**: Console in dev, JSON in production

---

## 🚀 SEO Implementation

### 1. SEO Component (`components/SEO.tsx`)

Dynamic SEO meta tags for all pages using custom React hooks.

#### Basic Usage:

```typescript
import SEO from '../components/SEO';

const MyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Page Title"
        description="Page description"
        keywords="keyword1, keyword2, keyword3"
        url="https://exoticcarstudio.com/page"
      />
      {/* Page content */}
    </>
  );
};
```

#### Advanced Usage (Product Page):

```typescript
<SEO
  title="Premium Ceramic Coating"
  description="9H hardness ceramic coating with 5-year warranty"
  keywords="ceramic coating, car protection, 9H coating"
  url="https://exoticcarstudio.com/services/ceramic-coating"
  type="product"
  product={{
    price: "28999",
    currency: "INR",
    availability: "in_stock"
  }}
/>
```

### 2. Structured Data (JSON-LD)

Automatically included in every page:

- **LocalBusiness** schema for Google My Business
- **Service** schema for service listings
- **AggregateRating** schema for reviews
- **OpeningHours** specification

### 3. Meta Tags Included:

#### Primary:
- Title, Description, Keywords
- Canonical URL
- Robots directive

#### Open Graph (Facebook):
- og:title, og:description, og:image
- og:type, og:url, og:locale

#### Twitter Cards:
- twitter:card, twitter:title
- twitter:description, twitter:image

#### Mobile:
- Viewport settings
- Apple touch icons
- Theme colors

### 4. Sitemap & Robots.txt

**Location**: `/public/sitemap.xml` and `/public/robots.txt`

**Sitemap includes**:
- All main pages
- All service detail pages
- Priority and change frequency settings
- Last modification dates

**Robots.txt**:
```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://exoticcarstudio.com/sitemap.xml
```

---

## 📝 Implementation Checklist

### For New Pages:

- [ ] Add SEO component with appropriate meta tags
- [ ] Update `sitemap.xml` with new URL
- [ ] Set appropriate page title and description
- [ ] Add relevant keywords for the page content
- [ ] Test Open Graph preview (use https://www.opengraph.xyz/)
- [ ] Test Twitter Card preview

### For New API Routes:

- [ ] Import logger utility
- [ ] Add request logging with timing
- [ ] Add error logging in catch blocks
- [ ] Add form submission logging if applicable
- [ ] Add rate limiting
- [ ] Add input validation with Zod
- [ ] Sanitize all user inputs

### For Production Deployment:

- [ ] Update sitemap URLs with production domain
- [ ] Configure external logging service (Sentry, LogRocket, etc.)
- [ ] Set up monitoring alerts for security violations
- [ ] Test all meta tags with SEO tools
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Set up Google Analytics (if not already done)

---

## 🛡️ Best Practices

### Security:
1. Never log sensitive data (passwords, tokens, credit cards)
2. Always validate and sanitize user inputs
3. Use HTTPS in production
4. Keep dependencies updated
5. Review security headers regularly

### Logging:
1. Log all API requests for audit trails
2. Log security violations immediately
3. Include context in error logs
4. Use appropriate log levels
5. Monitor logs regularly in production

### SEO:
1. Keep titles under 60 characters
2. Keep descriptions under 160 characters
3. Use unique meta tags for each page
4. Update sitemap when adding new pages
5. Test mobile responsiveness
6. Optimize images with alt text
7. Use semantic HTML

---

## 🔗 Useful Resources

- [Content Security Policy Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [Open Graph Protocol](https://ogp.me/)
- [Schema.org Documentation](https://schema.org/)
- [Google Search Console](https://search.google.com/search-console)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

---

## 📞 Support

For questions or issues:
- **Developer**: Harsh Surela
- **LinkedIn**: [https://www.linkedin.com/in/harsh-surela-2b73aa21a/](https://www.linkedin.com/in/harsh-surela-2b73aa21a/)
- **Email**: contact@exoticcarstudio.com
