"use client"

import * as React from "react"
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary"
import { AlertCircle, RefreshCw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import * as Sentry from "@sentry/nextjs"
import { captureError } from "@/lib/sentry-utils"

interface ErrorFallbackProps {
  error: Error
  resetErrorBoundary: () => void
}

function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
  // Log error to console and send to Sentry
  React.useEffect(() => {
    console.error("Error caught by ErrorBoundary:", error)

    // Send to Sentry for production monitoring
    captureError(error, {
      errorBoundary: "ErrorBoundary",
      componentStack: error.stack,
    })
  }, [error])

  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-100">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 flex-shrink-0 text-red-600 dark:text-red-400 mt-0.5" aria-hidden="true" />
            <div className="flex-1 space-y-3">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold">Something went wrong</h2>
                <p className="text-sm text-red-700 dark:text-red-200">
                  We apologize for the inconvenience. An unexpected error occurred.
                </p>
              </div>

              {/* Show error details in development */}
              {process.env.NODE_ENV === "development" && error.message && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium hover:text-red-800 dark:hover:text-red-50 transition-colors">
                    Error details
                  </summary>
                  <div className="mt-2 p-3 bg-red-100/50 dark:bg-red-900/30 rounded text-xs font-mono overflow-auto max-h-32">
                    {error.message}
                    {error.stack && (
                      <pre className="mt-2 whitespace-pre-wrap break-all">
                        {error.stack}
                      </pre>
                    )}
                  </div>
                </details>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <Button
                  onClick={resetErrorBoundary}
                  className="flex items-center justify-center gap-2"
                  variant="default"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Try again
                </Button>
                <Button
                  onClick={() => window.location.href = "/"}
                  variant="outline"
                  className="flex items-center justify-center gap-2"
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                  Go to homepage
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional help text */}
        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>If this problem persists, please contact us or try refreshing the page.</p>
        </div>
      </div>
    </div>
  )
}

export interface ErrorBoundaryProps {
  children: React.ReactNode
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
  fallback?: React.ComponentType<ErrorFallbackProps>
}

/**
 * ErrorBoundary component for catching React errors and displaying a graceful fallback UI.
 *
 * Wraps children in an error boundary that catches JavaScript errors anywhere in the
 * component tree, logs those errors, and displays a fallback UI instead of the
 * broken component tree.
 *
 * @example
 * ```tsx
 * <ErrorBoundary>
 *   <YourComponent />
 * </ErrorBoundary>
 * ```
 */
export const ErrorBoundary = React.forwardRef<
  React.ElementRef<typeof ReactErrorBoundary>,
  ErrorBoundaryProps
>(({ children, onError, fallback = ErrorFallback }, ref) => {
  const handleError = (error: Error, info: React.ErrorInfo) => {
    // Log error details
    console.error("ErrorBoundary caught an error:", error, info)

    // Send to Sentry with additional context
    captureError(error, {
      componentStack: info.componentStack,
      errorBoundary: "ReactErrorBoundary",
      digest: (error as any).digest,
    })

    // Call custom error handler if provided
    if (onError) {
      onError(error, info)
    }
  }

  return (
    <ReactErrorBoundary
      FallbackComponent={fallback}
      onError={handleError}
      onReset={() => {
        // Optional: reset any state when retrying
        window.scrollTo(0, 0)
      }}
    >
      {children}
    </ReactErrorBoundary>
  )
})

ErrorBoundary.displayName = "ErrorBoundary"

export { ErrorFallback }
