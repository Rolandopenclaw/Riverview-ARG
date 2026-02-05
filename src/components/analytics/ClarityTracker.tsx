/**
 * Microsoft Clarity Heat Mapping & Analytics Component
 *
 * Feature #88: Heat mapping implementation
 *
 * This component initializes Microsoft Clarity for heat maps,
 * session recordings, and user behavior analytics.
 *
 * Privacy Features:
 * - IP address masking (built-in)
 * - Sensitive input masking (configured via data attributes)
 * - GDPR/CCPA compliance support
 */

'use client';

import { useEffect } from 'react';
import { initClarity, isClarityEnabled } from '@/lib/clarity';

/**
 * ClarityTracker Component
 *
 * Integrates Microsoft Clarity for heat mapping and user analytics.
 * Add this component to the root layout to enable tracking on all pages.
 *
 * Privacy Configuration:
 * - Only enabled in production with valid Project ID
 * - Sensitive inputs can be masked with data-clarity-mask="true"
 * - IP addresses are automatically anonymized by Clarity
 *
 * @example
 * // In app/layout.tsx
 * import { ClarityTracker } from '@/components/analytics/ClarityTracker';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         {children}
 *         <ClarityTracker />
 *       </body>
 *     </html>
 *   );
 * }
 */
export function ClarityTracker() {
  useEffect(() => {
    // Initialize Clarity when component mounts
    try {
      initClarity();
    } catch (error) {
      console.error('[Clarity] Failed to initialize:', error);
    }
  }, []);

  // This component doesn't render any UI
  return null;
}

/**
 * Hook to track custom Clarity events
 *
 * Use this hook in components to track user interactions:
 * - Form submissions
 * - Button clicks
 * - Page engagement
 *
 * @example
 * function ContactForm() {
 *   const trackEvent = useClarityEvent();
 *
 *   const handleSubmit = () => {
 *     // Submit form...
 *     trackEvent('contact_form_submitted', 'homepage');
 *   };
 *
 *   return <form onSubmit={handleSubmit}>...</form>;
 * }
 */
export function useClarityEvent() {
  const trackEvent = (eventName: string, value?: string) => {
    if (typeof window === 'undefined') return;
    if (!window.clarity) {
      console.warn('[Clarity] Not initialized, event not tracked:', eventName);
      return;
    }

    try {
      // @ts-ignore
      window.clarity('event', eventName, value);
      if (process.env.NODE_ENV === 'development') {
        console.log('[Clarity] Event tracked:', eventName, value);
      }
    } catch (error) {
      console.error('[Clarity] Error tracking event:', error);
    }
  };

  return trackEvent;
}

/**
 * Hook to set Clarity user identification
 *
 * Use this to tag sessions with user identifiers for analysis.
 * IMPORTANT: Never pass PII (personally identifiable information).
 * Use hashed/anonymized user IDs only.
 *
 * @example
 * function Dashboard() {
 *   const identifyUser = useClarityIdentify();
 *
 *   useEffect(() => {
 *     const userId = hash(session.user.id); // Hash the ID
 *     identifyUser(userId);
 *   }, []);
 *
 *   return <div>...</div>;
 * }
 */
export function useClarityIdentify() {
  const identify = (userId: string, sessionId?: string) => {
    if (typeof window === 'undefined') return;
    if (!window.clarity) {
      console.warn('[Clarity] Not initialized, user not identified');
      return;
    }

    try {
      // @ts-ignore
      window.clarity('set', 'userId', userId);
      if (sessionId) {
        // @ts-ignore
        window.clarity('set', 'sessionId', sessionId);
      }
      if (process.env.NODE_ENV === 'development') {
        console.log('[Clarity] User identified:', userId);
      }
    } catch (error) {
      console.error('[Clarity] Error identifying user:', error);
    }
  };

  return identify;
}

/**
 * Hook to set Clarity custom tags
 *
 * Use tags to segment data in the Clarity dashboard:
 * - User type (lead, customer)
 * - Page category
 * - A/B test variant
 * - Custom dimensions
 *
 * @example
 * function PricingPage() {
 *   const setTag = useClarityTag();
 *
 *   useEffect(() => {
 *     setTag('pageCategory', 'pricing');
 *     setTag('abTestVariant', 'variant-a');
 *   }, []);
 *
 *   return <div>...</div>;
 * }
 */
export function useClarityTag() {
  const setTag = (key: string, value: string) => {
    if (typeof window === 'undefined') return;
    if (!window.clarity) {
      console.warn('[Clarity] Not initialized, tag not set');
      return;
    }

    try {
      // @ts-ignore
      window.clarity('set', key, value);
      if (process.env.NODE_ENV === 'development') {
        console.log('[Clarity] Tag set:', key, value);
      }
    } catch (error) {
      console.error('[Clarity] Error setting tag:', error);
    }
  };

  return setTag;
}

export default ClarityTracker;
