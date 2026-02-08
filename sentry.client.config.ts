/**
 * Sentry Client-Side Configuration
 *
 * This file configures Sentry for browser-side error tracking.
 * It's automatically loaded by @sentry/nextjs SDK.
 *
 * @see https://docs.sentry.io/platforms/javascript/guides/nextjs/
 */

import * as Sentry from "@sentry/nextjs";

const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;
const ENVIRONMENT = process.env.NODE_ENV || "development";

Sentry.init({
  dsn: SENTRY_DSN,

  // Environment helps filter errors in Sentry dashboard
  environment: ENVIRONMENT,

  // Sample rate for tracing (performance monitoring)
  // 1.0 = 100% in development for full visibility
  // 0.1 = 10% in production to reduce quota usage
  tracesSampleRate: ENVIRONMENT === "production" ? 0.1 : 1.0,

  // Sample rate for session replay (if enabled)
  // This records user sessions for debugging
  replaysSessionSampleRate: ENVIRONMENT === "production" ? 0.1 : 1.0,
  replaysOnErrorSampleRate: 1.0,

  // Filter out sensitive data
  beforeSend(event, hint) {
    // Don't send events in development (they'll be in console)
    if (ENVIRONMENT === "development") {
      console.warn("[Sentry] Would send event:", event);
      return null; // Don't send to Sentry in development
    }

    // Remove sensitive data from request headers
    if (event.request?.headers) {
      delete event.request.headers["authorization"];
      delete event.request.headers["cookie"];
      delete event.request.headers["x-api-key"];
    }

    // Sanitize user data if present
    if (event.user?.email) {
      const email = event.user.email;
      const [local, domain] = email.split("@");
      if (domain) {
        event.user.email = `${local[0]}***@${domain[0]}***.${domain.split(".")[1]}`;
      }
    }

    return event;
  },

  // Integrations
  integrations: [
    // Browser tracing for performance monitoring
    Sentry.browserTracingIntegration({
      // Track navigation and route changes
      tracePropagationTargets: ["localhost", "^\\"],
    }),

    // Session replay (optional, helps debug issues)
    Sentry.replayIntegration({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],

  // Performance monitoring
  // Track route changes and API calls
  beforeSendTransaction(event) {
    if (ENVIRONMENT === "development") {
      console.log("[Sentry] Transaction:", event);
      return null;
    }
    return event;
  },

  // Debug mode (only in development)
  debug: ENVIRONMENT === "development",

  // Error filters
  ignoreErrors: [
    // Random browser extensions that cause errors
    "top.GLOBALS",
    "originalCreateNotification",
    "canvas.contentDocument",
    "MyApp_RemoveAllHighlights",
    "http://tt.epicplay.com",
    "Can't find variable: ZiteReader",
    "jigsaw is not defined",
    "ComboSearch is not defined",
    "http://loading.retry.widdit.com/",
    "atomicFindClose",

    // Facebook flakiness
    "fb_xd_fragment",

    // Network errors that are not actionable
    "Script error", // See: http://stackoverflow.com/questions/5913978/cryptic-script-error-reported-by-javascript-on-windows
    "Non-Error promise rejection captured",

    // Chrome extension errors
    /.*chrome-extension:\/\/.*/,
  ],

  // Denoising URLs
  denyUrls: [
    // Chrome extensions
    /extensions\//i,
    /^chrome:\/\//i,
    /^chrome-extension:\/\//i,

    // Firefox extensions
    /^resource:\/\//i,
    /^about:\/\//i,

    // Third-party scripts
    /graph\.facebook\.com/i,
    /connect\.facebook\.net\/en_US\/all\.js/i,
    /eatdifferent\.com\.woopra-ns\.com/i,
    /static\.woopra\.com\/js\/woopra\.js/i,
    /extensions\//i,
    /^chrome:\/\//i,
    /127\.0\.0\.1:4001\/requesterror/i,
    /1\.http.*twitter.*/i,
  ],

  // Attach stack traces to all messages
  attachStacktrace: true,

  // Set maximum number of breadcrumbs
  maxBreadcrumbs: 50,
});

export {};
