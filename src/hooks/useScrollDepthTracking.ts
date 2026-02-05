'use client';

/**
 * useScrollDepthTracking Hook
 *
 * Tracks how far users scroll down the page and sends events to GA4
 * at milestone percentages: 25%, 50%, 75%, 90%, and 100%
 *
 * Feature #86: Event tracking for key interactions
 */

import { useEffect, useRef } from 'react';
import { trackScrollDepth, isGA4Configured, debugGA4Event } from '@/lib/ga4';

// Milestone percentages to track
const SCROLL_MILESTONES = [25, 50, 75, 90, 100];

export function useScrollDepthTracking() {
  const trackedMilestones = useRef<Set<number>>(new Set());

  useEffect(() => {
    // Only track if GA4 is configured
    if (!isGA4Configured()) {
      return;
    }

    // Reset milestones when route changes
    trackedMilestones.current.clear();

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollableHeight = scrollHeight - clientHeight;

      // Calculate scroll percentage
      const scrollPercentage = scrollableHeight > 0
        ? Math.round((scrollTop / scrollableHeight) * 100)
        : 0;

      // Check if we've reached any new milestones
      SCROLL_MILESTONES.forEach((milestone) => {
        if (
          scrollPercentage >= milestone &&
          !trackedMilestones.current.has(milestone)
        ) {
          // Track this milestone
          trackScrollDepth(milestone);
          debugGA4Event('riverview_scroll_depth', {
            scroll_depth: milestone,
            page_url: window.location.href,
          });

          // Mark this milestone as tracked
          trackedMilestones.current.add(milestone);
        }
      });
    };

    // Add scroll event listener with passive option for performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Clean up event listener on unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return null;
}
