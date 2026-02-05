/**
 * Google Analytics 4 (GA4) Tracking Utilities
 *
 * This module provides utilities for tracking events and pageviews
 * in Google Analytics 4 for the Riverview Assets Recovery website.
 *
 * Event Schema Documentation:
 * - All events follow GA4's recommended event naming conventions
 * - Custom events are prefixed with the project name to avoid conflicts
 * - All events include recommended parameters where applicable
 */

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void;
  }
}

/**
 * GA4 Measurement ID (defaults to empty string - must be set via environment variable)
 */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

/**
 * Initialize GA4 with the measurement ID
 * This is called in the root layout to set up the tracking
 */
export const initGA4 = () => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_location: window.location.href,
      page_title: document.title,
      // Send anonymous IP for privacy compliance
      anonymize_ip: true,
      // Allow Google Signals for better cross-device tracking
      allow_google_signals: true,
    });
  }
};

/**
 * Track a pageview
 * This is automatically called on route changes
 */
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'page_view', {
      page_location: url,
      page_title: title || document.title,
      send_to: GA_MEASUREMENT_ID,
    });
  }
};

/**
 * Track CTA button clicks
 * @param ctaLocation - Where the CTA is located (e.g., 'hero', 'footer', 'sidebar')
 * @param ctaText - The text of the CTA button
 * @param destinationUrl - Where the CTA links to
 */
export const trackCTAClick = (ctaLocation: string, ctaText: string, destinationUrl?: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_cta_click', {
      cta_location: ctaLocation,
      cta_text: ctaText,
      destination_url: destinationUrl || 'unknown',
      link_url: window.location.href,
    });
  }
};

/**
 * Track form submissions
 * @param formType - The type of form (e.g., 'contact', 'eligibility', 'county-inquiry')
 * @param formId - The ID of the form
 * @param success - Whether the submission was successful
 */
export const trackFormSubmission = (formType: string, formId: string, success: boolean = true) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_form_submit', {
      form_type: formType,
      form_id: formId,
      success: success,
      page_url: window.location.href,
    });
  }
};

/**
 * Track form field interactions
 * @param formType - The type of form
 * @param fieldName - The field being interacted with
 * @param interactionType - Type of interaction (focus, blur, change)
 */
export const trackFormFieldInteraction = (
  formType: string,
  fieldName: string,
  interactionType: 'focus' | 'blur' | 'change'
) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_form_field_interaction', {
      form_type: formType,
      field_name: fieldName,
      interaction_type: interactionType,
      page_url: window.location.href,
    });
  }
};

/**
 * Track state selection from state cards
 * @param stateName - The name of the selected state
 * @param stateCode - The 2-letter state code
 */
export const trackStateSelection = (stateName: string, stateCode: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_state_select', {
      state_name: stateName,
      state_code: stateCode,
      page_url: window.location.href,
    });
  }
};

/**
 * Track county selection from county lists
 * @param countyName - The name of the selected county
 * @param stateCode - The 2-letter state code
 */
export const trackCountySelection = (countyName: string, stateCode: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_county_select', {
      county_name: countyName,
      state_code: stateCode,
      page_url: window.location.href,
    });
  }
};

/**
 * Track search queries
 * @param searchQuery - The search query text
 * @param resultCount - Number of results returned
 */
export const trackSearch = (searchQuery: string, resultCount?: number) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'search', {
      search_term: searchQuery,
      results_count: resultCount || 0,
      page_url: window.location.href,
    });
  }
};

/**
 * Track file downloads
 * @param fileName - The name of the downloaded file
 * @param fileType - The type of file (e.g., 'pdf', 'doc')
 * @param fileUrl - The URL of the file
 */
export const trackFileDownload = (fileName: string, fileType: string, fileUrl: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_file_download', {
      file_name: fileName,
      file_type: fileType,
      link_url: fileUrl,
      page_url: window.location.href,
    });
  }
};

/**
 * Track phone number clicks
 * @param phoneNumber - The phone number clicked
 * @param location - Where the phone number was clicked
 */
export const trackPhoneClick = (phoneNumber: string, location: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_phone_click', {
      phone_number: phoneNumber,
      click_location: location,
      page_url: window.location.href,
    });
  }
};

/**
 * Track email link clicks
 * @param emailAddress - The email address clicked
 * @param location - Where the email was clicked
 */
export const trackEmailClick = (emailAddress: string, location: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_email_click', {
      email_address: emailAddress,
      click_location: location,
      page_url: window.location.href,
    });
  }
};

/**
 * Track chat widget interactions
 * @param action - The action performed (open, close, send_message)
 * @param messageId - Optional message ID for sent messages
 */
export const trackChatInteraction = (action: 'open' | 'close' | 'send_message', messageId?: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_chat_interaction', {
      action: action,
      message_id: messageId || 'none',
      page_url: window.location.href,
    });
  }
};

/**
 * Track FAQ accordion interactions
 * @param questionId - ID of the FAQ question
 * @param questionText - The question text
 * @param action - expand or collapse
 */
export const trackFAQInteraction = (questionId: string, questionText: string, action: 'expand' | 'collapse') => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_faq_interaction', {
      question_id: questionId,
      question_text: questionText.substring(0, 100), // Limit to 100 chars
      action: action,
      page_url: window.location.href,
    });
  }
};

/**
 * Track video interactions (if videos are added later)
 * @param videoTitle - Title of the video
 * @param action - play, pause, complete
 * @param progress - Percentage of video watched (optional)
 */
export const trackVideoInteraction = (
  videoTitle: string,
  action: 'play' | 'pause' | 'complete',
  progress?: number
) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'video_progress', {
      video_title: videoTitle,
      action: action,
      progress_percent: progress || 0,
      page_url: window.location.href,
    });
  }
};

/**
 * Track errors for monitoring
 * @param errorType - Type of error (js_error, api_error, form_error)
 * @param errorMessage - The error message
 * @param errorContext - Additional context about the error
 */
export const trackError = (errorType: string, errorMessage: string, errorContext?: string) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_error', {
      error_type: errorType,
      error_message: errorMessage.substring(0, 500), // Limit to 500 chars
      error_context: errorContext || 'unknown',
      page_url: window.location.href,
    });
  }
};

/**
 * Check if GA4 is properly configured
 * @returns true if GA4 is configured and ready
 */
export const isGA4Configured = (): boolean => {
  return typeof window !== 'undefined' &&
         typeof window.gtag !== 'undefined' &&
         GA_MEASUREMENT_ID !== '';
};

/**
 * Track scroll depth milestones
 * @param depth - The scroll depth percentage (25, 50, 75, 90, 100)
 */
export const trackScrollDepth = (depth: number) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_scroll_depth', {
      scroll_depth: depth,
      page_url: window.location.href,
      page_title: document.title,
    });
  }
};

/**
 * Track time on page
 * @param seconds - Time spent on page in seconds
 */
export const trackTimeOnPage = (seconds: number) => {
  if (typeof window !== 'undefined' && window.gtag && GA_MEASUREMENT_ID) {
    window.gtag('event', 'riverview_time_on_page', {
      time_on_page_seconds: seconds,
      page_url: window.location.href,
      page_title: document.title,
    });
  }
};

/**
 * Debug utility to log GA4 events to console
 * Useful for development and testing
 */
export const debugGA4Event = (eventName: string, params: Record<string, any>) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[GA4 Debug] Event: ${eventName}`, params);
  }
};
