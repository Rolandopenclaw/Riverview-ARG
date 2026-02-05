"use client";

import { useState } from "react";
import * as Sentry from "@sentry/nextjs";
import {
  captureError,
  captureMessage,
  setUserContext,
  clearUserContext,
  addBreadcrumb,
  trackUserAction,
  trackApiError,
  trackPaymentError,
  trackLearningError,
  trackQuizError,
  trackCandidateError,
  isSentryConfigured,
} from "@/lib/sentry-utils";

export default function TestSentryPage() {
  const [testResults, setTestResults] = useState<string[]>([]);

  const addResult = (message: string, success: boolean = true) => {
    const icon = success ? "✅" : "❌";
    setTestResults((prev) => [...prev, `${icon} ${message}`]);
  };

  // Test 1: Basic Error Capture
  const testBasicError = () => {
    try {
      const error = new Error("Test error from Sentry test page");
      captureError(error, { testType: "basic", timestamp: Date.now() });
      addResult("Basic Error Capture - Error logged (check Sentry dashboard)");
    } catch (e) {
      addResult("Basic Error Capture - Failed", false);
    }
  };

  // Test 2: Error with User Context
  const testErrorWithContext = () => {
    try {
      setUserContext({
        id: "test-user-123",
        email: "test@example.com",
        role: "admin",
      });

      const error = new Error("Test error with user context");
      captureError(error, { testType: "with_user_context" });

      addResult("Error with User Context - Context set and error logged");
      clearUserContext();
    } catch (e) {
      addResult("Error with User Context - Failed", false);
    }
  };

  // Test 3: API Error Tracking
  const testApiError = () => {
    try {
      const error = new Error("API request failed");
      trackApiError("/api/test-endpoint", error, {
        method: "POST",
        params: { id: "123" },
        statusCode: 500,
      });
      addResult("API Error Tracking - API error logged with context");
    } catch (e) {
      addResult("API Error Tracking - Failed", false);
    }
  };

  // Test 4: Payment Error Tracking
  const testPaymentError = () => {
    try {
      const error = new Error("Payment processing failed");
      trackPaymentError(error, {
        amount: 99.99,
        currency: "USD",
        paymentMethod: "credit_card",
        stripeErrorCode: "card_declined",
      });
      addResult("Payment Error Tracking - Payment error logged");
    } catch (e) {
      addResult("Payment Error Tracking - Failed", false);
    }
  };

  // Test 5: Learning Error Tracking
  const testLearningError = () => {
    try {
      const error = new Error("Course load failed");
      trackLearningError(error, {
        courseId: "course-123",
        lessonId: "lesson-456",
        userId: "user-789",
        action: "load_lesson",
      });
      addResult("Learning Error Tracking - LMS error logged");
    } catch (e) {
      addResult("Learning Error Tracking - Failed", false);
    }
  };

  // Test 6: Quiz Error Tracking
  const testQuizError = () => {
    try {
      const error = new Error("Quiz submission failed");
      trackQuizError(error, {
        quizId: "quiz-123",
        questionId: "question-456",
        userId: "user-789",
        action: "submit_quiz",
      });
      addResult("Quiz Error Tracking - Quiz error logged");
    } catch (e) {
      addResult("Quiz Error Tracking - Failed", false);
    }
  };

  // Test 7: Candidate Error Tracking
  const testCandidateError = () => {
    try {
      const error = new Error("Profile update failed");
      trackCandidateError(error, {
        candidateId: "candidate-123",
        profileSection: "experience",
        action: "update_profile",
      });
      addResult("Candidate Error Tracking - Profile error logged");
    } catch (e) {
      addResult("Candidate Error Tracking - Failed", false);
    }
  };

  // Test 8: Message Capture
  const testMessageCapture = () => {
    try {
      captureMessage("Test message from Sentry test page", "info");
      addResult("Message Capture - Info message logged");
    } catch (e) {
      addResult("Message Capture - Failed", false);
    }
  };

  // Test 9: User Context Management
  const testUserContext = () => {
    try {
      setUserContext({
        id: "test-user-456",
        email: "context-test@example.com",
        role: "user",
        plan: "premium",
      });
      addResult("User Context - User context set successfully");

      // Update context
      setUserContext({
        id: "test-user-456",
        email: "context-test@example.com",
        role: "admin",
        plan: "enterprise",
      });
      addResult("User Context - User context updated");

      clearUserContext();
      addResult("User Context - User context cleared");
    } catch (e) {
      addResult("User Context - Failed", false);
    }
  };

  // Test 10: Breadcrumb Tracking
  const testBreadcrumbs = () => {
    try {
      addBreadcrumb("User clicked button", "user", "info", { buttonId: "test-button" });
      addBreadcrumb("User navigated to page", "navigation", "info", { page: "/test-sentry" });
      addBreadcrumb("User submitted form", "form", "info", { formId: "test-form" });

      const error = new Error("Error after breadcrumbs");
      captureError(error, { testType: "breadcrumbs" });

      addResult("Breadcrumb Tracking - 3 breadcrumbs added and error logged");
    } catch (e) {
      addResult("Breadcrumb Tracking - Failed", false);
    }
  };

  // Test 11: Async Error Handling
  const testAsyncError = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      throw new Error("Async error test");
    } catch (error) {
      captureError(error, { testType: "async", asyncOperation: true });
      addResult("Async Error Handling - Async error caught and logged");
    }
  };

  // Test 12: Error Boundary Testing
  const testErrorBoundary = () => {
    try {
      // This simulates an error that would be caught by an error boundary
      Sentry.captureException(new Error("Error boundary test error"));
      addResult("Error Boundary Test - Error captured for boundary");
    } catch (e) {
      addResult("Error Boundary Test - Failed", false);
    }
  };

  // Run all tests
  const runAllTests = () => {
    setTestResults([]);
    addResult("Starting Sentry Integration Tests...");
    addResult(`Sentry Configured: ${isSentryConfigured() ? "Yes" : "No (dev mode)"}`);

    setTimeout(() => testBasicError(), 100);
    setTimeout(() => testErrorWithContext(), 200);
    setTimeout(() => testApiError(), 300);
    setTimeout(() => testPaymentError(), 400);
    setTimeout(() => testLearningError(), 500);
    setTimeout(() => testQuizError(), 600);
    setTimeout(() => testCandidateError(), 700);
    setTimeout(() => testMessageCapture(), 800);
    setTimeout(() => testUserContext(), 900);
    setTimeout(() => testBreadcrumbs(), 1000);
    setTimeout(() => testAsyncError(), 1100);
    setTimeout(() => testErrorBoundary(), 1200);
  };

  // Clear results
  const clearResults = () => {
    setTestResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 px-6 py-4">
            <h1 className="text-2xl font-bold text-white">Sentry Error Logging Test Page</h1>
            <p className="text-blue-100 mt-1">Comprehensive testing for Sentry integration</p>
          </div>

          {/* Configuration Status */}
          <div className="px-6 py-4 bg-gray-50 border-b">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Configuration Status</h2>
                <p className="text-sm text-gray-600">
                  Sentry DSN: {process.env.NEXT_PUBLIC_SENTRY_DSN ? "✅ Configured" : "⚠️ Not configured"}
                </p>
                <p className="text-sm text-gray-600">
                  Environment: {process.env.NODE_ENV}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Status</p>
                <p className={`text-sm font-semibold ${isSentryConfigured() ? "text-green-600" : "text-yellow-600"}`}>
                  {isSentryConfigured() ? "Active" : "Development Mode"}
                </p>
              </div>
            </div>
          </div>

          {/* Test Buttons */}
          <div className="px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Test Scenarios</h2>
              <div className="space-x-2">
                <button
                  onClick={runAllTests}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Run All Tests
                </button>
                <button
                  onClick={clearResults}
                  className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                >
                  Clear Results
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TestButton
                title="1. Basic Error Capture"
                description="Capture a simple error"
                onClick={testBasicError}
              />
              <TestButton
                title="2. Error with User Context"
                description="Set user context before error"
                onClick={testErrorWithContext}
              />
              <TestButton
                title="3. API Error Tracking"
                description="Track API request failures"
                onClick={testApiError}
              />
              <TestButton
                title="4. Payment Error Tracking"
                description="Track payment processing errors"
                onClick={testPaymentError}
              />
              <TestButton
                title="5. Learning Error Tracking"
                description="Track LMS/course errors"
                onClick={testLearningError}
              />
              <TestButton
                title="6. Quiz Error Tracking"
                description="Track quiz/exam errors"
                onClick={testQuizError}
              />
              <TestButton
                title="7. Candidate Error Tracking"
                description="Track candidate profile errors"
                onClick={testCandidateError}
              />
              <TestButton
                title="8. Message Capture"
                description="Send an info message"
                onClick={testMessageCapture}
              />
              <TestButton
                title="9. User Context Management"
                description="Set, update, and clear user context"
                onClick={testUserContext}
              />
              <TestButton
                title="10. Breadcrumb Tracking"
                description="Add breadcrumbs before error"
                onClick={testBreadcrumbs}
              />
              <TestButton
                title="11. Async Error Handling"
                description="Capture async/await errors"
                onClick={testAsyncError}
              />
              <TestButton
                title="12. Error Boundary Test"
                description="Test error boundary integration"
                onClick={testErrorBoundary}
              />
            </div>
          </div>

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="px-6 py-4 bg-gray-50 border-t">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Test Results</h2>
              <div className="bg-white rounded-md border p-4 max-h-96 overflow-y-auto">
                {testResults.map((result, index) => (
                  <p key={index} className="text-sm font-mono mb-1">
                    {result}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Information */}
          <div className="px-6 py-4 bg-blue-50 border-t">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">ℹ️ Information</h3>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• In development mode, errors are logged to console but not sent to Sentry</li>
              <li>• In production, errors are sent to your Sentry dashboard</li>
              <li>• Check your Sentry dashboard to verify error reports</li>
              <li>• User emails and IP addresses are automatically sanitized</li>
              <li>• Session Replay is enabled with 10% sampling rate</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestButton({
  title,
  description,
  onClick,
}: {
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-left p-4 bg-white border border-gray-300 rounded-md hover:border-blue-500 hover:shadow-md transition-all"
    >
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <p className="text-xs text-gray-600 mt-1">{description}</p>
    </button>
  );
}
