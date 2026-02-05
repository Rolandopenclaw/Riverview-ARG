"use client"

import * as React from "react"
import { ErrorBoundary } from "@/components/ui/error-boundary"

interface ErrorProviderProps {
  children: React.ReactNode
}

/**
 * ErrorProvider wraps the application in an ErrorBoundary to catch React errors.
 * This ensures that any component errors are handled gracefully with a fallback UI.
 */
export function ErrorProvider({ children }: ErrorProviderProps) {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        // Log the error
        console.error("Application error caught by ErrorProvider:", error, errorInfo)

        // In production, send to error reporting service
        if (process.env.NODE_ENV === "production") {
          // TODO: Send to Sentry, LogRocket, or similar service
          console.log("Production error logged - would send to error tracking service")
        }
      }}
    >
      {children}
    </ErrorBoundary>
  )
}
