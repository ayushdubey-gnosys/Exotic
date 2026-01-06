/**
 * Mixpanel Usage Examples
 *
 * Import and use these functions in your components to track events
 */

import { trackEvent, identifyUser, trackPageView } from './mixpanel';

// Example 1: Track button click
export const trackButtonClick = () => {
  trackEvent('Button Clicked', {
    button_name: 'Book Service',
    page: 'Home',
  });
};

// Example 2: Track page view in a component
export const trackHomePage = () => {
  trackPageView('Home Page');
};

// Example 3: Track form submission
export const trackFormSubmit = (formName: string) => {
  trackEvent('Form Submitted', {
    form_name: formName,
    timestamp: new Date().toISOString(),
  });
};

// Example 4: Identify a user after login
export const identifyLoggedInUser = (userId: string, email: string, name: string) => {
  identifyUser(userId, {
    $email: email,
    $name: name,
    signup_date: new Date().toISOString(),
  });
};

/**
 * Usage in React components:
 *
 * import { trackEvent } from '@/lib/mixpanel';
 *
 * function MyComponent() {
 *   const handleClick = () => {
 *     trackEvent('Service Selected', { service: 'Ceramic Coating' });
 *   };
 *
 *   return <button onClick={handleClick}>Book Service</button>;
 * }
 */
