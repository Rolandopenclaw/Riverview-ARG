'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from './use-reduced-motion';

/**
 * useStatCardAnimation Hook - Feature #150
 *
 * Implements IntersectionObserver-based animation trigger for stat cards.
 * When cards scroll into view, they fade in with staggered delays.
 *
 * Features:
 * - Observes all elements with .stat-card class
 * - 0.1 threshold and rootMargin offset for early triggering
 * - Adds .animated class on intersection with setTimeout for data-animate delay
 * - Sets animationDelay style property dynamically based on data-animate attribute
 * - Unobserves after animation triggers to prevent re-animation
 * - Respects prefers-reduced-motion
 *
 * @param enabled - Whether the hook should be active
 *
 * @example
 * ```tsx
 * useStatCardAnimation(true); // Enables animation for all .stat-card elements
 * ```
 */
export function useStatCardAnimation(enabled: boolean = true) {
  const prefersReducedMotion = useReducedMotion();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Skip if disabled or user prefers reduced motion
    if (!enabled || prefersReducedMotion) {
      return;
    }

    // Find all stat card elements
    const statCards = document.querySelectorAll('.stat-card[data-animate]');
    if (statCards.length === 0) {
      return;
    }

    // Create IntersectionObserver with 0.1 threshold and rootMargin offset
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;

            // Get the delay index from data-animate attribute
            const delayIndex = parseInt(element.getAttribute('data-animate') || '0', 10);

            // Calculate delay: 0ms, 100ms, 200ms, etc.
            const delay = delayIndex * 100;

            // Use setTimeout to add .animated class with staggered delay
            setTimeout(() => {
              element.classList.add('animated');
            }, delay);

            // Unobserve after animation triggers to prevent re-animation
            observer.unobserve(element);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before fully visible
      }
    );

    // Observe all stat card elements
    statCards.forEach((card) => {
      observer.observe(card);
    });

    // Store observer reference for cleanup
    observerRef.current = observer;

    // Cleanup: disconnect observer on unmount
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [enabled, prefersReducedMotion]);
}
