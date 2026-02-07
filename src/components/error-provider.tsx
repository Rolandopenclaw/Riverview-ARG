"use client"

import * as React from "react"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import * as Sentry from "@sentry/nextjs"
import { captureError } from "@/lib/sentry-utils"

interface ErrorProviderProps {
  children: React.ReactNode
}

/**
 * ErrorProvider wraps the application in an ErrorBoundary to catch React errors.
 * This ensures that any component errors are handled gracefully with a fallback UI.
 *
 * Errors are automatically reported to Sentry for production monitoring.
 */
export function ErrorProvider({ children }: ErrorProviderProps) {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        // Log the error to console for debugging
        console.error("Application error caught by ErrorProvider:", error, errorInfo)

        // Send to Sentry with additional context
        captureError(error, {
          componentStack: errorInfo.componentStack,
          errorBoundary: "ErrorProvider",
          digest: errorInfo.digest,
        })
      }}
    >
      {children}
    </ErrorBoundary>
  )
}
