/**
 * Sentry Server-Side Configuration
 *
 * This file configures Sentry for server-side error tracking.
 * It's automatically loaded by @sentry/nextjs SDK for API routes and SSR.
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

  // Filter out sensitive data before sending to Sentry
  beforeSend(event, hint) {
    // Don't send events in development
    if (ENVIRONMENT === "development") {
      console.warn("[Sentry] Would send event:", event);
      return null;
    }

    // Remove sensitive data from request headers
    if (event.request?.headers) {
      delete event.request.headers["authorization"];
      delete event.request.headers["cookie"];
      delete event.request.headers["x-api-key"];
      delete event.request.headers["x-auth-token"];
    }

    // Sanitize request body (may contain passwords, tokens, etc.)
    if (event.request?.data) {
      const sanitized = { ...event.request.data };

      // Remove common sensitive fields
      const sensitiveFields = [
        "password",
        "token",
        "secret",
        "apiKey",
        "api_key",
        "accessToken",
        "refreshToken",
        "privateKey",
        "ssn",
        "creditCard",
      ];

      sensitiveFields.forEach((field) => {
        if (sanitized[field]) {
          sanitized[field] = "[REDACTED]";
        }
      });

      event.request.data = sanitized;
    }

    // Sanitize user data
    if (event.user?.email) {
      const email = event.user.email;
      const [local, domain] = email.split("@");
      if (domain) {
        event.user.email = `${local[0]}***@${domain[0]}***.${domain.split(".")[1]}`;
      }
    }

    return event;
  },

  // Performance monitoring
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
    // HTTP errors that are expected
    "Non-Error promise rejection captured",
  ],

  // Attach stack traces to all messages
  attachStacktrace: true,

  // Set maximum number of breadcrumbs
  maxBreadcrumbs: 50,
});

export {};
