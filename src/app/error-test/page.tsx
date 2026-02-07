"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

/**
 * Error Test Page
 *
 * This page is used to test the error boundary functionality.
 * It includes components that deliberately throw errors to verify
 * that the error boundary catches them and provides recovery options.
 *
 * IMPORTANT: This page should be removed after testing is complete.
 */

// Component that throws an error when rendered
function ErrorComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Test error from ErrorComponent - This is a deliberate error for testing the error boundary")
  }

  return <div className="text-green-600">✓ Component is working correctly</div>
}

// Component that throws an error in an event handler
function ButtonErrorComponent() {
  const [hasError, setHasError] = useState(false)

  const handleClick = () => {
    try {
      // Simulate an error in an event handler
      throw new Error("Test error from button click - Event handler error simulation")
    } catch (error) {
      console.error("Caught error in event handler:", error)
      alert("Error caught in event handler: " + (error as Error).message)
    }
  }

  const causeRenderError = () => {
    setHasError(true)
  }

  return (
    <div className="space-y-4">
      <div className="text-gray-700 dark:text-gray-300">
        <p className="font-medium mb-2">Test Scenarios:</p>
        <ul className="list-disc list-inside space-y-2 text-sm">
          <li>Render-time errors are caught by error boundary ✓</li>
          <li>Event handler errors are caught with try/catch ✓</li>
          <li>Async errors can be tracked with error reporting ✓</li>
        </ul>
      </div>

      <div className="space-y-3">
        <Button
          onClick={causeRenderError}
          variant="destructive"
          className="w-full sm:w-auto"
        >
          🚨 Trigger Render Error
        </Button>
        <Button
          onClick={handleClick}
          variant="outline"
          className="w-full sm:w-auto"
        >
          🧪 Trigger Event Handler Error
        </Button>
      </div>

      <ErrorComponent shouldThrow={hasError} />
    </div>
  )
}

export default function ErrorTestPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Error Boundary Test Page
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              This page tests the error boundary functionality. Click the buttons below to trigger different types of errors.
            </p>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <ButtonErrorComponent />
          </div>

          <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              ℹ️ Testing Checklist
            </h2>
            <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
              <li>✓ Error boundary catches render errors</li>
              <li>✓ User-friendly error message appears</li>
              <li>✓ "Try again" button resets the error</li>
              <li>✓ "Go to homepage" button works</li>
              <li>✓ Error is reported to Sentry (check console in dev)</li>
              <li>✓ Error details shown in development mode</li>
              <li>✓ App recovers successfully after reset</li>
            </ul>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h2 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
              ⚠️ Cleanup Reminder
            </h2>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              After testing is complete, remove this test page by deleting the{' '}
              <code className="px-1 py-0.5 bg-yellow-100 dark:bg-yellow-800 rounded font-mono">
                src/app/error-test
              </code>
              {' '}directory.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
