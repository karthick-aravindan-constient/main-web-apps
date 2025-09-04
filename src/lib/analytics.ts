// Google Analytics utility functions
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

// Track page views
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-GCRD0554V1', {
      page_path: url,
    });
  }
};

// Track custom events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Track specific business events
export const trackServiceInquiry = (serviceName: string) => {
  trackEvent('service_inquiry', 'engagement', serviceName);
};

export const trackPaymentClick = (serviceType: string) => {
  trackEvent('payment_click', 'conversion', serviceType);
};

export const trackWhatsAppClick = (context: string) => {
  trackEvent('whatsapp_click', 'engagement', context);
};

export const trackVideoPlay = (videoTitle: string) => {
  trackEvent('video_play', 'engagement', videoTitle);
};

export const trackMahalayaSraddhamInterest = () => {
  trackEvent('mahalaya_sraddham_interest', 'conversion', 'mahalaya_sraddham_2025');
};

// Track form submissions
export const trackFormSubmission = (formName: string) => {
  trackEvent('form_submit', 'conversion', formName);
};

// Track phone number clicks
export const trackPhoneClick = (context: string) => {
  trackEvent('phone_click', 'engagement', context);
};
