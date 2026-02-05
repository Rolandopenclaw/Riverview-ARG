/**
 * Microsoft Clarity Heat Mapping & Analytics Integration
 *
 * Feature #88: Heat mapping implementation for user behavior insights
 *
 * This module provides Microsoft Clarity integration for:
 * - Heat maps (click, movement, scroll)
 * - Session recordings
 * - User behavior analytics
 * - Conversion funnels
 *
 * Privacy Features:
 * - IP address masking (built-in)
 * - Sensitive input masking (configured via data attributes)
 * - GDPR/CCPA compliance support
 */

/**
 * Get the Microsoft Clarity Project ID from environment variables
 *
 * To get your Project ID:
 * 1. Sign up at https://clarity.microsoft.com/
 * 2. Create a new project
 * 3. Copy the Project ID (format: string of characters)
 */
export const CLARITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '';

/**
 * Check if Clarity is enabled and configured
 */
export const isClarityEnabled = (): boolean => {
  // Only enable in production or when explicitly enabled for testing
  const isProduction = process.env.NODE_ENV === 'production';
  const hasProjectId = Boolean(CLARITY_PROJECT_ID);

  return isProduction && hasProjectId;
};

/**
 * Initialize Microsoft Clarity
 *
 * This function injects the Clarity script and initializes tracking.
 * Call this once in the app layout.
 */
export const initClarity = (): void => {
  if (typeof window === 'undefined') {
    return; // Skip on server side
  }

  if (!isClarityEnabled()) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[Clarity] Clarity is disabled in development');
    }
    return;
  }

  // Avoid double initialization
  if (window.clarity) {
    return;
  }

  // Clarity initialization script
  // @ts-ignore - Adding clarity to window
  (function(c,l,a,r,i,t,y){
    // @ts-ignore
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    // @ts-ignore
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    // @ts-ignore
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", CLARITY_PROJECT_ID);

  console.log('[Clarity] Initialized with project:', CLARITY_PROJECT_ID);
};

/**
 * Track custom events in Clarity
 *
 * Use this to track specific user actions for funnel analysis:
 * - Form submissions
 * - Button clicks
 * - Page interactions
 *
 * @param eventName - Name of the event to track
 * @param value - Optional value associated with the event
 */
export const trackClarityEvent = (eventName: string, value?: string): void => {
  if (typeof window === 'undefined') return;
  if (!window.clarity) return;

  try {
    // @ts-ignore
    window.clarity('event', eventName, value);
    console.log('[Clarity] Event tracked:', eventName, value);
  } catch (error) {
    console.error('[Clarity] Error tracking event:', error);
  }
};

/**
 * Identify user in Clarity
 *
 * Use this to associate sessions with user IDs (hashed/anonymized).
 * Do NOT pass PII (personally identifiable information).
 *
 * @param userId - Anonymized user identifier
 * @param sessionId - Optional session identifier
 */
export const identifyClarityUser = (userId: string, sessionId?: string): void => {
  if (typeof window === 'undefined') return;
  if (!window.clarity) return;

  try {
    // @ts-ignore
    window.clarity('set', 'userId', userId);
    if (sessionId) {
      // @ts-ignore
      window.clarity('set', 'sessionId', sessionId);
    }
    console.log('[Clarity] User identified:', userId);
  } catch (error) {
    console.error('[Clarity] Error identifying user:', error);
  }
};

/**
 * Set custom tags for filtering in Clarity dashboard
 *
 * Use tags to segment data by:
 * - User type (lead, customer)
 * - Page category
 * - A/B test variant
 * - Custom dimensions
 *
 * @param key - Tag key
 * @param value - Tag value
 */
export const setClarityTag = (key: string, value: string): void => {
  if (typeof window === 'undefined') return;
  if (!window.clarity) return;

  try {
    // @ts-ignore
    window.clarity('set', key, value);
    console.log('[Clarity] Tag set:', key, value);
  } catch (error) {
    console.error('[Clarity] Error setting tag:', error);
  }
};

/**
 * Extend TypeScript Window interface to include Clarity
 */
declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Privacy configuration for sensitive elements
 *
 * Add data-clarity-mask="true" to input fields containing:
 * - Email addresses
 * - Phone numbers
 * - Social security numbers
 * - Credit card information
 * - Passwords (always masked by default)
 *
 * Example:
 * <input type="email" data-clarity-mask="true" />
 * <input type="tel" data-clarity-mask="true" />
 */
export const CLARITY_MASK_ATTR = 'data-clarity-mask';

/**
 * Prevent Clarity from recording specific elements
 *
 * Add data-clarity-unmask="false" to completely hide elements from recordings
 *
 * Example:
 * <div data-clarity-unmask="false">Sensitive content</div>
 */
export const CLARITY_UNMASK_ATTR = 'data-clarity-unmask';
