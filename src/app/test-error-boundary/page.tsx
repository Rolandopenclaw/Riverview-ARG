"use client"

import * as React from "react"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { Button } from "@/components/ui/button"
import { Callout } from "@/components/ui/callout"

/**
 * Test component that throws an error when the trigger is clicked
 */
function ThrowErrorComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Test error: This is a deliberate error to test the ErrorBoundary!")
  }

  return (
    <div className="p-6 bg-green-50 dark:bg-green-950/50 rounded-lg border border-green-200 dark:border-green-900/50">
      <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-2">
        Component is working correctly
      </h3>
      <p className="text-sm text-green-700 dark:text-green-200">
        This component will throw an error when you click the button below.
      </p>
    </div>
  )
}

/**
 * Component that throws a rendering error
 */
function BadComponent() {
  const [shouldThrow, setShouldThrow] = React.useState(false)

  return (
    <div className="space-y-4">
      <Button
        onClick={() => setShouldThrow(true)}
        variant="destructive"
        className="w-full sm:w-auto"
      >
        Trigger Error
      </Button>
      <ThrowErrorComponent shouldThrow={shouldThrow} />
    </div>
  )
}

/**
 * Component with an async error handler
 */
function AsyncErrorComponent() {
  const [error, setError] = React.useState<Error | null>(null)

  const triggerAsyncError = () => {
    // Simulate an async error (e.g., from a fetch call)
    setTimeout(() => {
      setError(new Error("Async error: Failed to load data from API"))
    }, 100)
  }

  if (error) {
    throw error
  }

  return (
    <div className="space-y-4">
      <Button
        onClick={triggerAsyncError}
        variant="destructive"
        className="w-full sm:w-auto"
      >
        Trigger Async Error
      </Button>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        This will simulate an error from an asynchronous operation (like a failed API call).
      </p>
    </div>
  )
}

/**
 * Component that causes an infinite loop (resource exhaustion)
 */
function InfiniteLoopComponent() {
  const [shouldLoop, setShouldLoop] = React.useState(false)

  if (shouldLoop) {
    // This will cause a "Too many re-renders" error
    setShouldLoop(true)
  }

  return (
    <div className="space-y-4">
      <Button
        onClick={() => setShouldLoop(true)}
        variant="destructive"
        className="w-full sm:w-auto"
      >
        Trigger Infinite Loop Error
      </Button>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        This will cause an infinite re-render loop, triggering the error boundary.
      </p>
    </div>
  )
}

/**
 * Component with undefined property access
 */
function UndefinedAccessComponent() {
  const [accessUndefined, setAccessUndefined] = React.useState(false)

  if (accessUndefined) {
    // @ts-expect-error - Intentionally accessing undefined for testing
    const result = undefined.property.nestedProperty
    return <div>{result}</div>
  }

  return (
    <div className="space-y-4">
      <Button
        onClick={() => setAccessUndefined(true)}
        variant="destructive"
        className="w-full sm:w-auto"
      >
        Trigger Undefined Access Error
      </Button>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        This attempts to access a property on undefined, causing a TypeError.
      </p>
    </div>
  )
}

export default function TestErrorBoundaryPage() {
  const [key, setKey] = React.useState(0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              Error Boundary Testing
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              This page tests the React ErrorBoundary component with various error scenarios.
            </p>
          </div>

          {/* Info Callout */}
          <Callout
            variant="info"
            title="About Error Boundaries"
          >
            Error boundaries are React components that catch JavaScript errors anywhere in their
            child component tree, log those errors, and display a fallback UI instead of the
            crashed component tree. They catch errors during rendering, in lifecycle methods,
            and in constructors of the whole tree below them.
          </Callout>

          {/* Warning Callout */}
          <Callout
            variant="warning"
            title="Testing Instructions"
          >
            Click any of the "Trigger Error" buttons below to test different error scenarios.
            Each section is wrapped in its own ErrorBoundary, so errors won't affect other sections.
            Click "Try again" to reset the error state.
          </Callout>

          {/* Reset Button */}
          <div className="flex justify-center">
            <Button
              onClick={() => setKey(prev => prev + 1)}
              variant="outline"
              className="gap-2"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Reset All Tests
            </Button>
          </div>

          {/* Test Scenarios */}
          <div className="space-y-6">
            {/* Test 1: Basic Error */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Test 1: Basic Rendering Error
              </h2>
              <ErrorBoundary key={`test1-${key}`}>
                <BadComponent />
              </ErrorBoundary>
            </section>

            {/* Test 2: Async Error */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Test 2: Async Error (Simulated API Failure)
              </h2>
              <ErrorBoundary key={`test2-${key}`}>
                <AsyncErrorComponent />
              </ErrorBoundary>
            </section>

            {/* Test 3: Infinite Loop */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Test 3: Infinite Loop (Too Many Re-renders)
              </h2>
              <ErrorBoundary key={`test3-${key}`}>
                <InfiniteLoopComponent />
              </ErrorBoundary>
            </section>

            {/* Test 4: Undefined Access */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Test 4: Undefined Property Access
              </h2>
              <ErrorBoundary key={`test4-${key}`}>
                <UndefinedAccessComponent />
              </ErrorBoundary>
            </section>

            {/* Test 5: Working Component (No Error) */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Test 5: Working Component (No Error)
              </h2>
              <ErrorBoundary key={`test5-${key}`}>
                <div className="p-6 bg-blue-50 dark:bg-blue-950/50 rounded-lg border border-blue-200 dark:border-blue-900/50">
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    This component works perfectly!
                  </h3>
                  <p className="text-sm text-blue-700 dark:text-blue-200">
                    No errors here. This demonstrates that the ErrorBoundary allows normal components to render without issues.
                  </p>
                </div>
              </ErrorBoundary>
            </section>
          </div>

          {/* Development Info */}
          {process.env.NODE_ENV === "development" && (
            <Callout
              variant="success"
              title="Development Mode"
            >
              In development mode, you'll see detailed error information including the error message
              and stack trace. In production, these details are hidden for security reasons.
            </Callout>
          )}
        </div>
      </div>
    </div>
  )
}
