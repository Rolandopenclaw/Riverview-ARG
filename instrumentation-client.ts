import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || "",
  // Environment
  environment: process.env.NODE_ENV,

  // Set tracesSampleRate to 1.0 to capture 100%
  // of transactions for performance monitoring.
  tracesSampleRate: 1.0,

  // Capture Replay for sessions
  replaysSessionSampleRate: 0.1, // 10% of sessions

  // Capture Replay for errors
  replaysOnErrorSampleRate: 1.0, // 100% of errors

  // Replay configuration - Sentry automatically adds replay integration
  // when replaysSessionSampleRate or replaysOnErrorSampleRate are set
  replayOptions: {
    // Mask sensitive text
    maskAllText: true,
    // Block media elements
    blockAllMedia: true,
  },

  // Single beforeSend hook that combines all filtering logic
  beforeSend(event, hint) {
    // Don't send events in development
    if (process.env.NODE_ENV === "development") {
      return null;
    }

    // Filter out browser extension errors
    if (event.exception?.values?.[0]?.stacktrace?.frames) {
      const frames = event.exception.values[0].stacktrace.frames;
      const lastFrame = frames[frames.length - 1];

      if (lastFrame?.filename && (
        lastFrame.filename.includes("extension") ||
        lastFrame.filename.includes("chrome-extension") ||
        lastFrame.filename.includes("safari-extension")
      )) {
        return null;
      }
    }

    // Sanitize user data
    if (event.user) {
      // Remove email from user object
      delete event.user.email;
      // Remove IP address
      delete event.user.ip_address;
    }

    // Sanitize request headers and IP
    if (event.request) {
      if (event.request.headers) {
        delete event.request.headers["authorization"];
        delete event.request.headers["cookie"];
        delete event.request.headers["x-csrf-token"];
      }
      delete event.request.ip_address;
    }

    return event;
  },

  // Ignore specific errors
  ignoreErrors: [
    // Browser extensions
    "top.GLOBALS",
    // Random plugins/extensions
    "originalCreateNotification",
    "canvas.contentDocument",
    "MyApp_RemoveAllHighlights",
    // Facebook errors
    "fb_xd_fragment",
    // Network errors that are common and not actionable
    "Network request failed",
    "Failed to fetch",
  ],

  // Deny URLs for performance monitoring
  denyUrls: [
    // Chrome extensions
    /extensions\//i,
    /^chrome:\/\//i,
    /^chrome-extension:\/\//i,
    // Firefox extensions
    /^resource:\/\//i,
    /^moz-extension:\/\//i,
    // Safari extensions
    /^safari-web-extension:\/\//i,
  ],
});

// Export navigation instrumentation hook for Next.js App Router
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
