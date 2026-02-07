"use client"

import { useEffect } from "react"
import * as Sentry from "@sentry/nextjs"
import { AlertCircle, RefreshCw, Home } from "lucide-react"

/**
 * Global Error Boundary for Next.js App Router
 *
 * This file catches errors that occur in the root layout or during server rendering.
 * It's a special Next.js file that must be named exactly "global-error.tsx" and
 * placed in the app directory.
 *
 * IMPORTANT: This error boundary will ONLY catch errors in:
 * - The root layout component
 * - Server components
 * - During initial HTML generation
 *
 * For client-side component errors, the ErrorProvider wrapper is used instead.
 *
 * @see https://nextjs.org/docs/app/building-your-application/routing/error-handling#global-errortsx
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to console for debugging
    console.error("Global error caught:", error)

    // Send error to Sentry if configured
    if (error) {
      Sentry.captureException(error, {
        level: "fatal",
        tags: {
          errorBoundary: "global",
        },
        extra: {
          digest: error.digest,
        },
      })
    }
  }, [error])

  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-2xl w-full">
            <div className="rounded-lg border border-red-200 bg-white dark:border-red-900/50 dark:bg-gray-800 p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-12 w-12 text-red-600 dark:text-red-400" aria-hidden="true" />
                </div>
                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Something went seriously wrong
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300">
                      We apologize for the inconvenience. A critical error occurred that prevented the page from loading properly.
                    </p>
                  </div>

                  {/* Show error details in development */}
                  {process.env.NODE_ENV === "development" && (
                    <details className="mt-4">
                      <summary className="cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                        Technical details (development only)
                      </summary>
                      <div className="mt-3 p-4 bg-gray-100 dark:bg-gray-900 rounded text-sm font-mono overflow-auto max-h-64">
                        <div className="space-y-2">
                          <div>
                            <span className="font-semibold">Error:</span> {error.message}
                          </div>
                          {error.digest && (
                            <div>
                              <span className="font-semibold">Digest:</span> {error.digest}
                            </div>
                          )}
                          {error.stack && (
                            <div>
                              <span className="font-semibold">Stack trace:</span>
                              <pre className="mt-1 whitespace-pre-wrap break-all text-xs">
                                {error.stack}
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    </details>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      onClick={() => {
                        reset()
                        window.location.href = "/"
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      Try again
                    </button>
                    <button
                      onClick={() => {
                        window.location.href = "/"
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded-md border border-gray-300 dark:border-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                    >
                      <Home className="h-4 w-4" aria-hidden="true" />
                      Go to homepage
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional help text */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                If this problem persists, please{" "}
                <a href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">
                  contact us
                </a>
                {" "}or try refreshing the page.
              </p>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                Error ID: {error.digest || "unknown"}
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
