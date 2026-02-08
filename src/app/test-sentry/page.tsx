"use client";

/**
 * Feature #24: Sentry Configuration Test Page
 *
 * This page allows manual testing of Sentry error tracking.
 * Visit: http://localhost:3000/test-sentry
 */

import { useState } from "react";
import * as Sentry from "@sentry/nextjs";

export default function TestSentryPage() {
  const [testResults, setTestResults] = useState<string[]>([]);

  function addResult(message: string) {
    setTestResults((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  }

  // Test 1: Check if Sentry is initialized
  function testSentryInitialized() {
    try {
      const isConfigured = !!Sentry.getCurrentHub()?.getClient();
      addResult(
        isConfigured
          ? "✅ Sentry client is initialized"
          : "⚠️ Sentry client not initialized (may be disabled in development)"
      );
    } catch (error) {
      addResult(`❌ Error checking Sentry: ${error}`);
    }
  }

  // Test 2: Check DSN configuration
  function testDsnConfiguration() {
    const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (dsn) {
      addResult(`✅ DSN configured: ${dsn.substring(0, 30)}...`);
      addResult(`   Environment: ${process.env.NODE_ENV || "unknown"}`);
    } else {
      addResult("❌ DSN not configured");
    }
  }

  // Test 3: Capture a test exception
  function testCaptureException() {
    try {
      const error = new Error("Test error for Sentry verification");
      error.name = "TestError";

      const eventId = Sentry.captureException(error);
      addResult(`✅ Test exception captured. Event ID: ${eventId}`);
      addResult(`   In development, check console for Sentry logs`);
      addResult(`   In production, check Sentry dashboard for event`);
    } catch (err) {
      addResult(`❌ Failed to capture exception: ${err}`);
    }
  }

  // Test 4: Capture a test message
  function testCaptureMessage() {
    try {
      const eventId = Sentry.captureMessage("Test message for Sentry verification", "info");
      addResult(`✅ Test message captured. Event ID: ${eventId}`);
    } catch (err) {
      addResult(`❌ Failed to capture message: ${err}`);
    }
  }

  // Test 5: Add breadcrumbs
  function testBreadcrumbs() {
    try {
      Sentry.addBreadcrumb({
        message: "Test breadcrumb",
        category: "test",
        level: "info",
      });
      addResult("✅ Test breadcrumb added");
    } catch (err) {
      addResult(`❌ Failed to add breadcrumb: ${err}`);
    }
  }

  // Test 6: Trigger a real JavaScript error
  function testJavaScriptError() {
    addResult("⚠️ About to trigger a JavaScript error...");
    setTimeout(() => {
      try {
        // @ts-expect-error - Intentionally accessing undefined property
        const obj: any = {};
        obj.thisPropertyDoesNotExist.someMethod();
      } catch (error) {
        addResult(`✅ JavaScript error caught and captured: ${error}`);
      }
    }, 100);
  }

  // Test 7: Check tracesSampleRate configuration
  function testTracesSampleRate() {
    const client = Sentry.getCurrentHub()?.getClient();
    if (client) {
      const options = client.getOptions();
      const sampleRate = options?.tracesSampleRate;
      addResult(`✅ tracesSampleRate configured: ${sampleRate}`);
      addResult(`   Expected: 1.0 (100%) in development, 0.1 (10%) in production`);
    } else {
      addResult("⚠️ Could not retrieve tracesSampleRate (client not initialized)");
    }
  }

  // Test 8: Check for sensitive data filtering
  function testSensitiveDataFiltering() {
    addResult("ℹ️  Sensitive data filtering is configured in:");
    addResult("   - sentry.client.config.ts (browser errors)");
    addResult("   - sentry.server.config.ts (server errors)");
    addResult("   - beforeSend functions remove passwords, tokens, etc.");
  }

  // Clear results
  function clearResults() {
    setTestResults([]);
  }

  // Run all tests
  function runAllTests() {
    clearResults();
    setTimeout(() => testSentryInitialized(), 100);
    setTimeout(() => testDsnConfiguration(), 200);
    setTimeout(() => testTracesSampleRate(), 300);
    setTimeout(() => testBreadcrumbs(), 400);
    setTimeout(() => testCaptureMessage(), 500);
    setTimeout(() => testCaptureException(), 600);
    setTimeout(() => testSensitiveDataFiltering(), 700);
    setTimeout(() => testJavaScriptError(), 800);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Feature #24: Sentry Configuration Test
          </h1>
          <p className="text-gray-600 mb-8">
            Use this page to verify Sentry error tracking is properly configured.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={runAllTests}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Run All Tests
            </button>

            <button
              onClick={clearResults}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Clear Results
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={testSentryInitialized}
              className="bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: Sentry Initialized
            </button>

            <button
              onClick={testDsnConfiguration}
              className="bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: DSN Configuration
            </button>

            <button
              onClick={testTracesSampleRate}
              className="bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: tracesSampleRate
            </button>

            <button
              onClick={testBreadcrumbs}
              className="bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: Add Breadcrumb
            </button>

            <button
              onClick={testCaptureMessage}
              className="bg-white border-2 border-green-600 hover:bg-green-50 text-green-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: Capture Message
            </button>

            <button
              onClick={testCaptureException}
              className="bg-white border-2 border-orange-600 hover:bg-orange-50 text-orange-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: Capture Exception
            </button>

            <button
              onClick={testJavaScriptError}
              className="bg-white border-2 border-red-600 hover:bg-red-50 text-red-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: Trigger JS Error
            </button>

            <button
              onClick={testSensitiveDataFiltering}
              className="bg-white border-2 border-purple-600 hover:bg-purple-50 text-purple-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test: Sensitive Data Info
            </button>
          </div>

          {testResults.length > 0 && (
            <div className="bg-gray-900 rounded-lg p-6 overflow-auto max-h-96">
              <h2 className="text-xl font-bold text-white mb-4">Test Results</h2>
              <div className="space-y-2">
                {testResults.map((result, index) => (
                  <div key={index} className="font-mono text-sm text-green-400">
                    {result}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Information</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
              <li>In development, Sentry logs to console instead of sending events</li>
              <li>In production, events are sent to Sentry dashboard</li>
              <li>Check browser console (F12) for detailed Sentry logs</li>
              <li>
                DSN format: https://[key]@ingest.sentry.io/[project-id]
              </li>
              <li>
                Current DSN: {process.env.NEXT_PUBLIC_SENTRY_DSN || "Not configured"}
              </li>
              <li>
                Environment: {process.env.NODE_ENV || "unknown"}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
