import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
  product?: {
    price?: string;
    currency?: string;
    availability?: string;
  };
}

const SEO: React.FC<SEOProps> = ({
  title = 'Exotic Car Detailing Studio',
  description = 'Premium car detailing services for exotic and luxury vehicles. Ceramic coating, paint protection, and professional detailing in Ahmedabad, India.',
  keywords = 'car detailing, ceramic coating, paint protection, exotic cars, luxury car care, PPF, Ahmedabad, Gujarat, India',
  image = 'https://exoticcarstudio.com/og-image.jpg',
  url = 'https://exoticcarstudio.com',
  type = 'website',
  article,
  product,
}) => {
  const fullTitle = title === 'Exotic Car Detailing Studio' ? title : `${title} | Exotic Car Detailing Studio`;
  const canonicalUrl = url || typeof window !== 'undefined' ? window.location.href : 'https://exoticcarstudio.com';

  // Structured data for local business
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    'name': 'Exotic Car Detailing Studio',
    'image': image,
    'description': description,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'near Bopal, opposite Kia Showroom, Jaldhara1',
      'addressLocality': 'Bopal',
      'addressRegion': 'Gujarat',
      'postalCode': '380058',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 23.0225,
      'longitude': 72.5714
    },
    'url': 'https://exoticcarstudio.com',
    'telephone': '+919104910050',
    'priceRange': '₹₹₹',
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        'opens': '09:00',
        'closes': '18:00'
      }
    ],
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'reviewCount': '125'
    }
  };

  // Structured data for services
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': 'Car Detailing',
    'provider': {
      '@type': 'AutoRepair',
      'name': 'Exotic Car Detailing Studio'
    },
    'areaServed': {
      '@type': 'City',
      'name': 'Ahmedabad'
    },
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Car Detailing Services',
      'itemListElement': [
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Ceramic Coating'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Paint Protection Film'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Premium Detailing'
          }
        }
      ]
    }
  };

  // Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Exotic Car Detailing Studio',
    'alternateName': 'Exotic Cars',
    'url': 'https://exoticcarstudio.com',
    'logo': 'https://exoticcarstudio.com/logo.png',
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+919104910050',
      'contactType': 'customer service',
      'areaServed': 'IN',
      'availableLanguage': ['en', 'hi']
    },
    'sameAs': [
      'https://www.facebook.com/exoticcarstudio',
      'https://www.instagram.com/exoticcarstudio'
    ]
  };

  // Website Schema
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': 'Exotic Car Detailing Studio',
    'url': 'https://exoticcarstudio.com',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': 'https://exoticcarstudio.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  useEffect(() => {
    // Set document title
    document.title = fullTitle;

    // Helper function to update or create meta tag
    const updateMetaTag = (selector: string, attribute: string, content: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement;
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          element.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] || '');
        } else {
          element.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] || '');
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper function to update or create link tag
    const updateLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!element) {
        element = document.createElement('link');
        element.rel = rel;
        document.head.appendChild(element);
      }
      element.href = href;
    };

    // Primary Meta Tags
    updateMetaTag('meta[name="title"]', 'content', fullTitle);
    updateMetaTag('meta[name="description"]', 'content', description);
    updateMetaTag('meta[name="keywords"]', 'content', keywords);
    updateLinkTag('canonical', canonicalUrl);

    // Open Graph
    updateMetaTag('meta[property="og:type"]', 'content', type);
    updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[property="og:title"]', 'content', fullTitle);
    updateMetaTag('meta[property="og:description"]', 'content', description);
    updateMetaTag('meta[property="og:image"]', 'content', image);
    updateMetaTag('meta[property="og:site_name"]', 'content', 'Exotic Car Detailing Studio');
    updateMetaTag('meta[property="og:locale"]', 'content', 'en_IN');

    // Twitter
    updateMetaTag('meta[property="twitter:card"]', 'content', 'summary_large_image');
    updateMetaTag('meta[property="twitter:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[property="twitter:title"]', 'content', fullTitle);
    updateMetaTag('meta[property="twitter:description"]', 'content', description);
    updateMetaTag('meta[property="twitter:image"]', 'content', image);

    // Additional Meta Tags
    updateMetaTag('meta[name="robots"]', 'content', 'index, follow');
    updateMetaTag('meta[name="language"]', 'content', 'English');
    updateMetaTag('meta[name="author"]', 'content', 'Exotic Car Detailing Studio');

    // Structured Data
    let ldJsonScript = document.querySelector('script[type="application/ld+json"]');
    if (!ldJsonScript) {
      ldJsonScript = document.createElement('script');
      ldJsonScript.type = 'application/ld+json';
      document.head.appendChild(ldJsonScript);
    }
    ldJsonScript.textContent = JSON.stringify([
      localBusinessSchema,
      serviceSchema,
      organizationSchema,
      websiteSchema
    ]);

  }, [fullTitle, description, keywords, image, canonicalUrl, type, article, product]);

  return null;
};

export default SEO;
