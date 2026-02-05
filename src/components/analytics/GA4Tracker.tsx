'use client';

/**
 * GA4 Tracker Component
 *
 * This component tracks:
 * - Page views when routes change
 * - Scroll depth milestones
 *
 * Feature #85: Google Analytics 4 implementation
 * Feature #86: Event tracking for key interactions
 */

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView, isGA4Configured } from '@/lib/ga4';
import { useScrollDepthTracking } from '@/hooks/useScrollDepthTracking';

export function GA4Tracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Enable scroll depth tracking
  useScrollDepthTracking();

  useEffect(() => {
    // Only track if GA4 is configured
    if (isGA4Configured()) {
      const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
      trackPageView(url);
    }
  }, [pathname, searchParams]);

  return null;
}
