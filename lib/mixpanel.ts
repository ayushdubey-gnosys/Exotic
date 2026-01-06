import mixpanel from 'mixpanel-browser';

// Initialize Mixpanel with error handling
try {
  mixpanel.init('8701996af8e422113387cc499b19eeb4', {
    debug: false, // Set to false to suppress errors in console
    track_pageview: true,
    persistence: 'localStorage',
    ignore_dnt: true, // Ignore Do Not Track settings
    batch_requests: true,
  });
} catch (error) {
  // Silently fail if Mixpanel is blocked
  console.warn('Analytics unavailable');
}

// Track events
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  try {
    mixpanel.track(eventName, properties);
  } catch (error) {
    console.error('Mixpanel tracking error:', error);
  }
};

// Identify user
export const identifyUser = (userId: string, traits?: Record<string, any>) => {
  try {
    mixpanel.identify(userId);
    if (traits) {
      mixpanel.people.set(traits);
    }
  } catch (error) {
    console.error('Mixpanel identify error:', error);
  }
};

// Track page view
export const trackPageView = (pageName: string) => {
  try {
    mixpanel.track_pageview({ page: pageName });
  } catch (error) {
    console.error('Mixpanel page view error:', error);
  }
};

export default mixpanel;
