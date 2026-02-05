import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || "",
  // Environment
  environment: process.env.NODE_ENV,

  // Set tracesSampleRate to 1.0 to capture 100%
  // of transactions for performance monitoring.
  tracesSampleRate: 1.0,

  // Filter out development errors
  beforeSend(event, hint) {
    // Don't send events in development
    if (process.env.NODE_ENV === "development") {
      return null;
    }

    return event;
  },

  // Sanitize request headers
  beforeSend(event) {
    if (event.request?.headers) {
      // Remove sensitive headers
      const headers = { ...event.request.headers };
      delete headers["authorization"];
      delete headers["cookie"];
      delete headers["x-csrf-token"];
      delete headers["x-auth-token"];
      delete headers["x-api-key"];
      event.request.headers = headers;
    }

    // Sanitize user data
    if (event.user) {
      delete event.user.email;
      delete event.user.ip_address;
    }

    return event;
  },

  // Capture request context
  beforeSend(event, hint) {
    // Add request data for debugging
    if (event.request) {
      // Remove query parameters that might be sensitive
      if (event.request.query_string) {
        try {
          const params = new URLSearchParams(event.request.query_string);
          params.delete("token");
          params.delete("password");
          params.delete("secret");
          params.delete("key");
          event.request.query_string = params.toString();
        } catch (e) {
          // If parsing fails, remove entire query string
          delete event.request.query_string;
        }
      }
    }

    return event;
  },

  // Ignore specific errors
  ignoreErrors: [
    // Network errors that are common
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ENOTFOUND",
    // API rate limits
    "rate limit",
    "too many requests",
  ],
});
