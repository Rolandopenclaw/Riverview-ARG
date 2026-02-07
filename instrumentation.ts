/**
 * Sentry Instrumentation
 * =====================
 *
 * This file replaces the deprecated sentry.server.config.ts and sentry.edge.config.ts
 * files. Following Next.js 14+ best practices, Sentry initialization now happens
 * through the instrumentation hook.
 *
 * The instrumentation hook is called once when the Next.js server starts,
 * before any request is handled. This ensures Sentry is initialized early
 * and can capture errors from both server and edge runtime environments.
 *
 * Next.js 14+ requires exporting a `register()` function from instrumentation.ts
 * to prevent the file from being eliminated during the build process.
 *
 * @see https://nextjs.org/docs/app/building-your-application/configuring/instrumentation
 * @see https://docs.sentry.io/platforms/javascript/guides/nextjs/
 */

import * as Sentry from "@sentry/nextjs";

/**
 * Register function called by Next.js on server startup.
 * This initializes Sentry for both server and edge runtime environments.
 */
export function register() {
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    Sentry.init({
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

      // Environment: development, production, etc.
      environment: process.env.NODE_ENV,

      // Set tracesSampleRate to 1.0 to capture 100%
      // of transactions for performance monitoring.
      tracesSampleRate: 1.0,

      // Single beforeSend hook combining all filtering logic
      // from both server and edge configurations
      beforeSend(event, hint) {
        // Don't send events in development
        if (process.env.NODE_ENV === "development") {
          return null;
        }

        // Sanitize request headers
        if (event.request?.headers) {
          const headers = { ...event.request.headers };

          // Remove sensitive headers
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

        // Sanitize query parameters
        if (event.request?.query_string) {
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

        return event;
      },

      // Ignore specific errors that are not actionable
      ignoreErrors: [
        // Network errors that are common
        "ECONNREFUSED",
        "ETIMEDOUT",
        "ENOTFOUND",
        // API rate limits
        "rate limit",
        "too many requests",
        // Browser extension errors (from edge config)
        "top.GLOBALS",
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
      // Prevents errors from browser extensions from being reported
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

      // Enable performance monitoring for Node.js and Edge runtime
      // This replaces separate server/edge configurations
      // Sentry automatically detects the runtime environment
    });
  }
}

/**
 * Export dynamic configuration to prevent file elimination
 *
 * Next.js may eliminate files that don't have side effects during tree shaking.
 * By exporting this configuration, we ensure the instrumentation.ts file
 * is always included in the build and the register() function is called.
 *
 * Setting 'server: true' indicates this instrumentation runs on the server side.
 */
export const dynamic = "force-dynamic";
