/**
 * Performance Tracker Component
 *
 * This component initializes performance monitoring when mounted in the app.
 * It should be placed in the root layout to track all Core Web Vitals.
 *
 * Features:
 * - Automatic Core Web Vitals tracking
 * - Custom performance metrics
 * - Integration with GA4
 * - Development-mode debugging
 */

'use client';

import { useEffect } from 'react';
import { initPerformanceTracking } from '@/lib/performance';

export function PerformanceTracker() {
  useEffect(() => {
    // Only track in client-side
    if (typeof window !== 'undefined') {
      // Initialize Core Web Vitals tracking
      initPerformanceTracking();

      // Log initialization in development
      if (process.env.NODE_ENV === 'development') {
        console.log('[Performance] Core Web Vitals tracking initialized');
      }
    }
  }, []);

  // This component doesn't render anything
  return null;
}

/**
 * Hook to access performance data
 *
 * Usage:
 * ```tsx
 * const { metrics, report, budgets } = usePerformanceData();
 * ```
 */
export function usePerformanceData() {
  const [data, setData] = React.useState({
    metrics: [] as any[],
    report: null as any,
    budgets: null as any,
  });

  useEffect(() => {
    // Import dynamically to avoid SSR issues
    import('@/lib/performance').then(({ getPerformanceData }) => {
      setData(getPerformanceData());
    });
  }, []);

  return data;
}

// Import React for the hook
import React from 'react';
