/**
 * Performance Monitoring and Core Web Vitals Tracking
 *
 * This module provides comprehensive performance monitoring for the Riverview Assets
 * Recovery website, including Core Web Vitals (LCP, FID, CLS) and custom metrics.
 *
 * Features:
 * - Tracks Largest Contentful Paint (LCP) - loading performance
 * - Tracks First Input Delay (FID) - interactivity
 * - Tracks Cumulative Layout Shift (CLS) - visual stability
 * - Tracks First Contentful Paint (FCP) - initial render
 * - Tracks Time to First Byte (TTFB) - server response time
 * - Custom metrics for business-specific performance
 * - Integration with GA4 analytics
 * - Performance budget monitoring
 */

import { onCLS, onINP, onLCP, onFCP, onTTFB } from 'web-vitals';

/**
 * Performance metric interface
 */
export interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
  url: string;
}

/**
 * Performance budget thresholds (in milliseconds)
 * Based on Core Web Vitals thresholds and industry standards
 */
export const PERFORMANCE_BUDGETS = {
  // Core Web Vitals
  LCP: { good: 2500, poor: 4000 }, // Largest Contentful Paint
  INP: { good: 200, poor: 500 }, // Interaction to Next Paint (ms) - replaces FID
  CLS: { good: 0.1, poor: 0.25 }, // Cumulative Layout Shift (score)
  FCP: { good: 1800, poor: 3000 }, // First Contentful Paint
  TTFB: { good: 800, poor: 1800 }, // Time to First Byte

  // Custom budgets
  domContentLoaded: { good: 2000, poor: 4000 }, // DOM Content Loaded
  loadComplete: { good: 3000, poor: 6000 }, // Window Load Complete
  scriptExecution: { good: 500, poor: 1000 }, // Script execution time
};

/**
 * Rating function for performance metrics
 */
function getRating(name: string, value: number): 'good' | 'needs-improvement' | 'poor' {
  const budget = PERFORMANCE_BUDGETS[name as keyof typeof PERFORMANCE_BUDGETS];
  if (!budget) return 'good';

  if (value <= budget.good) return 'good';
  if (value <= budget.poor) return 'needs-improvement';
  return 'poor';
}

/**
 * Store metrics locally for debugging and analysis
 */
const metricsStore: PerformanceMetric[] = [];

/**
 * Add metric to store
 */
function storeMetric(metric: PerformanceMetric) {
  metricsStore.push(metric);

  // Keep only last 100 metrics to prevent memory issues
  if (metricsStore.length > 100) {
    metricsStore.shift();
  }

  // Store in localStorage for persistence across sessions
  try {
    const key = 'performance-metrics';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push(metric);
    // Keep last 50 metrics in localStorage
    if (existing.length > 50) {
      existing.shift();
    }
    localStorage.setItem(key, JSON.stringify(existing));
  } catch (e) {
    // Silently fail if localStorage is unavailable
  }
}

/**
 * Get all stored metrics
 */
export function getStoredMetrics(): PerformanceMetric[] {
  return [...metricsStore];
}

/**
 * Get metrics from localStorage
 */
export function getStoredMetricsFromStorage(): PerformanceMetric[] {
  try {
    const stored = localStorage.getItem('performance-metrics');
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Clear all stored metrics
 */
export function clearStoredMetrics() {
  metricsStore.length = 0;
  try {
    localStorage.removeItem('performance-metrics');
  } catch (e) {
    // Silently fail
  }
}

/**
 * Log metric to console in development mode
 */
function logMetric(metric: PerformanceMetric) {
  if (process.env.NODE_ENV === 'development') {
    const emoji = metric.rating === 'good' ? '✅' : metric.rating === 'needs-improvement' ? '⚠️' : '❌';
    console.log(
      `[Performance] ${emoji} ${metric.name}: ${metric.value.toFixed(2)}ms (${metric.rating})`
    );
  }
}

/**
 * Send metric to GA4
 */
function sendToGA4(metric: PerformanceMetric) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    const { gtag } = window as any;

    // Send event with metric data
    gtag('event', 'web_vitals', {
      event_category: 'Performance',
      event_label: metric.name,
      value: Math.round(metric.value),
      custom_map: {
        metric_rating: metric.rating,
        metric_url: metric.url,
      },
      // Custom parameters
      metric_rating: metric.rating,
      metric_url: metric.url,
      non_interaction: true, // Don't affect bounce rate
    });
  }
}

/**
 * Send metric to custom analytics endpoint
 * (Future: implement server-side tracking)
 */
async function sendToAnalyticsEndpoint(metric: PerformanceMetric) {
  // Only send in production to avoid unnecessary requests during development
  if (process.env.NODE_ENV === 'production') {
    try {
      await fetch('/api/analytics/performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metric),
      });
    } catch (e) {
      // Silently fail - performance monitoring shouldn't break the app
    }
  }
}

/**
 * Process a performance metric
 */
function processMetric(name: string, value: number) {
  const metric: PerformanceMetric = {
    name,
    value,
    rating: getRating(name, value),
    timestamp: Date.now(),
    url: typeof window !== 'undefined' ? window.location.href : '',
  };

  // Store metric
  storeMetric(metric);

  // Log metric in development
  logMetric(metric);

  // Send to analytics
  sendToGA4(metric);
  sendToAnalyticsEndpoint(metric);

  return metric;
}

/**
 * Initialize Core Web Vitals tracking
 *
 * This should be called once in the app initialization (e.g., in root layout)
 * It sets up continuous tracking of all Core Web Vitals metrics.
 */
export function initPerformanceTracking() {
  if (typeof window === 'undefined') return;

  // Track Largest Contentful Paint (LCP)
  onLCP((metric) => {
    processMetric('LCP', metric.value);
  });

  // Track Interaction to Next Paint (INP) - replaces FID
  onINP((metric) => {
    processMetric('INP', metric.value);
  });

  // Track Cumulative Layout Shift (CLS)
  onCLS((metric) => {
    processMetric('CLS', metric.value);
  });

  // Track First Contentful Paint (FCP)
  onFCP((metric) => {
    processMetric('FCP', metric.value);
  });

  // Track Time to First Byte (TTFB)
  onTTFB((metric) => {
    processMetric('TTFB', metric.value);
  });

  // Track custom navigation timing metrics
  trackNavigationTimings();
}

/**
 * Track Navigation Timing API metrics
 */
function trackNavigationTimings() {
  if (typeof window === 'undefined' || !window.performance) return;

  // Wait for page to fully load
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;

      if (perfData) {
        // DOM Content Loaded
        const domContentLoaded = perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart;
        processMetric('domContentLoaded', domContentLoaded);

        // Page Load Time
        const loadComplete = perfData.loadEventEnd - perfData.fetchStart;
        processMetric('loadComplete', loadComplete);

        // DNS Lookup Time
        const dnsLookup = perfData.domainLookupEnd - perfData.domainLookupStart;
        processMetric('dnsLookup', dnsLookup);

        // TCP Connection Time
        const tcpConnection = perfData.connectEnd - perfData.connectStart;
        processMetric('tcpConnection', tcpConnection);

        // Request Time
        const requestTime = perfData.responseEnd - perfData.requestStart;
        processMetric('requestTime', requestTime);
      }
    }, 0);
  });
}

/**
 * Get current page load performance from Performance API
 */
export function getCurrentPerformance(): Record<string, number> {
  if (typeof window === 'undefined' || !window.performance) {
    return {};
  }

  const perfData = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;

  if (!perfData) return {};

  return {
    // Navigation timing
    dnsLookup: perfData.domainLookupEnd - perfData.domainLookupStart,
    tcpConnection: perfData.connectEnd - perfData.connectStart,
    requestTime: perfData.responseEnd - perfData.requestStart,
    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.fetchStart,
    loadComplete: perfData.loadEventEnd - perfData.fetchStart,

    // Resource timing
    responseTime: perfData.responseEnd - perfData.requestStart,

    // Processing time
    domProcessing: perfData.domComplete - perfData.domInteractive,
    domInteractive: perfData.domInteractive - perfData.fetchStart,
  };
}

/**
 * Get resource timing data for specific resources
 */
export function getResourceTiming(filter?: string[]): Array<{
  name: string;
  duration: number;
  size: number;
}> {
  if (typeof window === 'undefined' || !window.performance) return [];

  const resources = window.performance.getEntriesByType('resource') as PerformanceResourceTiming[];

  return resources
    .filter((resource) => {
      if (!filter) return true;
      return filter.some((f) => resource.name.includes(f));
    })
    .map((resource) => ({
      name: resource.name,
      duration: resource.duration,
      size: resource.transferSize,
    }))
    .sort((a, b) => b.duration - a.duration);
}

/**
 * Generate performance report
 */
export function generatePerformanceReport(): {
  summary: {
    totalMetrics: number;
    good: number;
    needsImprovement: number;
    poor: number;
  };
  metrics: PerformanceMetric[];
  budgetStatus: Record<string, boolean>;
} {
  const metrics = getStoredMetricsFromStorage();

  const summary = {
    totalMetrics: metrics.length,
    good: metrics.filter((m) => m.rating === 'good').length,
    needsImprovement: metrics.filter((m) => m.rating === 'needs-improvement').length,
    poor: metrics.filter((m) => m.rating === 'poor').length,
  };

  // Check budget compliance
  const budgetStatus: Record<string, boolean> = {};
  Object.keys(PERFORMANCE_BUDGETS).forEach((key) => {
    const latestMetric = metrics.filter((m) => m.name === key).pop();
    if (latestMetric) {
      budgetStatus[key] = latestMetric.rating === 'good';
    }
  });

  return {
    summary,
    metrics,
    budgetStatus,
  };
}

/**
 * Check if performance budgets are met
 */
export function checkPerformanceBudgets(): {
  passed: boolean;
  budgets: Array<{
    name: string;
    current: number;
    threshold: number;
    status: 'pass' | 'fail';
  }>;
} {
  const metrics = getStoredMetricsFromStorage();
  const budgetChecks: Array<{
    name: string;
    current: number;
    threshold: number;
    status: 'pass' | 'fail';
  }> = [];

  Object.keys(PERFORMANCE_BUDGETS).forEach((key) => {
    const latestMetric = metrics.filter((m) => m.name === key).pop();
    if (latestMetric) {
      const budget = PERFORMANCE_BUDGETS[key as keyof typeof PERFORMANCE_BUDGETS];
      budgetChecks.push({
        name: key,
        current: latestMetric.value,
        threshold: budget.good,
        status: latestMetric.value <= budget.good ? 'pass' : 'fail',
      });
    }
  });

  const passed = budgetChecks.every((check) => check.status === 'pass');

  return {
    passed,
    budgets: budgetChecks,
  };
}

/**
 * Performance monitoring utility hook data
 */
export interface PerformanceData {
  metrics: PerformanceMetric[];
  report: ReturnType<typeof generatePerformanceReport>;
  budgets: ReturnType<typeof checkPerformanceBudgets>;
  currentPerformance: Record<string, number>;
}

/**
 * Get complete performance data for dashboards
 */
export function getPerformanceData(): PerformanceData {
  return {
    metrics: getStoredMetricsFromStorage(),
    report: generatePerformanceReport(),
    budgets: checkPerformanceBudgets(),
    currentPerformance: getCurrentPerformance(),
  };
}

/**
 * Track custom performance event
 * Use this for business-specific performance metrics
 */
export function trackCustomEvent(eventName: string, duration: number, metadata?: Record<string, any>) {
  const metric: PerformanceMetric & { metadata?: Record<string, any> } = {
    name: eventName,
    value: duration,
    rating: getRating(eventName, duration),
    timestamp: Date.now(),
    url: typeof window !== 'undefined' ? window.location.href : '',
    metadata,
  };

  storeMetric(metric as PerformanceMetric);
  logMetric(metric as PerformanceMetric);

  // Send to GA4 with custom metadata
  if (typeof window !== 'undefined' && (window as any).gtag) {
    const { gtag } = window as any;
    gtag('event', 'custom_performance', {
      event_category: 'Performance',
      event_label: eventName,
      value: Math.round(duration),
      ...metadata,
    });
  }
}
