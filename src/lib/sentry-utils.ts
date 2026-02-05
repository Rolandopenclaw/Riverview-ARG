"use client";

import * as Sentry from "@sentry/nextjs";

// Types for error context
export interface ErrorContext {
  [key: string]: any;
}

export interface UserContext {
  id?: string;
  email?: string;
  role?: string;
  [key: string]: any;
}

/**
 * Capture an error with additional context
 */
export function captureError(error: Error | unknown, context?: ErrorContext): void {
  if (process.env.NODE_ENV === "development") {
    console.error("[Sentry] Capturing error:", error, context);
    return; // Don't send to Sentry in development
  }

  Sentry.captureException(error, {
    extra: context,
  });
}

/**
 * Capture a message (for non-error events)
 */
export function captureMessage(message: string, level: "info" | "warning" | "error" = "info"): void {
  if (process.env.NODE_ENV === "development") {
    console.log(`[Sentry] Capturing message (${level}):`, message);
    return;
  }

  Sentry.captureMessage(message, {
    level,
  });
}

/**
 * Set user context for error reports
 */
export function setUserContext(user: UserContext): void {
  if (process.env.NODE_ENV === "development") {
    console.log("[Sentry] Setting user context:", user);
    return;
  }

  // Sanitize email before sending to Sentry
  const sanitizedUser = { ...user };
  if (sanitizedUser.email) {
    sanitizedUser.email = sanitizeEmail(sanitizedUser.email);
  }

  Sentry.setUser(sanitizedUser);
}

/**
 * Clear user context
 */
export function clearUserContext(): void {
  if (process.env.NODE_ENV === "development") {
    console.log("[Sentry] Clearing user context");
    return;
  }

  Sentry.setUser(null);
}

/**
 * Add a breadcrumb for user action tracking
 */
export function addBreadcrumb(
  message: string,
  category: string = "user",
  level: "info" | "warning" | "error" = "info",
  data?: any
): void {
  if (process.env.NODE_ENV === "development") {
    console.log(`[Sentry] Adding breadcrumb (${category}):`, message, data);
    return;
  }

  Sentry.addBreadcrumb({
    message,
    category,
    level,
    data,
  });
}

/**
 * Track user action for better error context
 */
export function trackUserAction(action: string, details?: any): void {
  addBreadcrumb(action, "user", "info", details);
}

// ========== Domain-Specific Error Tracking ==========

/**
 * Track API errors with request context
 */
export function trackApiError(
  endpoint: string,
  error: Error | unknown,
  context?: {
    method?: string;
    params?: any;
    statusCode?: number;
  }
): void {
  const errorContext: ErrorContext = {
    type: "api_error",
    endpoint,
    method: context?.method || "unknown",
    params: context?.params,
    statusCode: context?.statusCode,
  };

  captureError(error, errorContext);
}

/**
 * Track payment-related errors
 */
export function trackPaymentError(
  error: Error | unknown,
  context?: {
    amount?: number;
    currency?: string;
    paymentMethod?: string;
    stripeErrorCode?: string;
  }
): void {
  const errorContext: ErrorContext = {
    type: "payment_error",
    amount: context?.amount,
    currency: context?.currency,
    paymentMethod: context?.paymentMethod,
    stripeErrorCode: context?.stripeErrorCode,
  };

  captureError(error, errorContext);
}

/**
 * Track learning/LMS errors
 */
export function trackLearningError(
  error: Error | unknown,
  context?: {
    courseId?: string;
    lessonId?: string;
    userId?: string;
    action?: string;
  }
): void {
  const errorContext: ErrorContext = {
    type: "learning_error",
    courseId: context?.courseId,
    lessonId: context?.lessonId,
    userId: context?.userId,
    action: context?.action,
  };

  captureError(error, errorContext);
}

/**
 * Track quiz/exam errors
 */
export function trackQuizError(
  error: Error | unknown,
  context?: {
    quizId?: string;
    questionId?: string;
    userId?: string;
    action?: string;
  }
): void {
  const errorContext: ErrorContext = {
    type: "quiz_error",
    quizId: context?.quizId,
    questionId: context?.questionId,
    userId: context?.userId,
    action: context?.action,
  };

  captureError(error, errorContext);
}

/**
 * Track candidate profile errors
 */
export function trackCandidateError(
  error: Error | unknown,
  context?: {
    candidateId?: string;
    profileSection?: string;
    action?: string;
  }
): void {
  const errorContext: ErrorContext = {
    type: "candidate_error",
    candidateId: context?.candidateId,
    profileSection: context?.profileSection,
    action: context?.action,
  };

  captureError(error, errorContext);
}

// ========== Helper Functions ==========

/**
 * Sanitize email by masking most characters
 */
function sanitizeEmail(email: string): string {
  const [localPart, domain] = email.split("@");
  if (!domain) return "***@***.***";

  // Show first 2 chars and last char of local part
  const maskedLocal =
    localPart.length <= 3
      ? "***"
      : `${localPart.slice(0, 2)}${"*".repeat(localPart.length - 3)}${localPart.slice(-1)}`;

  // Show first char of domain name and TLD
  const [domainName, ...domainParts] = domain.split(".");
  const maskedDomain =
    domainName && domainParts.length > 0
      ? `${domainName[0]}${"*".repeat(Math.max(0, domainName.length - 1))}.${domainParts.join(".")}`
      : "***.***";

  return `${maskedLocal}@${maskedDomain}`;
}

/**
 * Track performance of critical operations
 */
export function trackPerformance(operation: string, duration: number): void {
  if (process.env.NODE_ENV === "development") {
    console.log(`[Sentry] Performance: ${operation} took ${duration}ms`);
    return;
  }

  Sentry.startSpan({ name: operation, op: "custom" }, () => {
    // Span is automatically tracked
  });
}

/**
 * Check if Sentry is properly configured
 */
export function isSentryConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_SENTRY_DSN && process.env.NODE_ENV !== "development";
}
