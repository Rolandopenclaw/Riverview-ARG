'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from './use-reduced-motion';

/**
 * useStatCardAnimation Hook - Features #150 & #178
 *
 * Implements IntersectionObserver-based animation trigger for stat cards and lazy elements.
 * When elements scroll into view, they animate in with staggered delays.
 *
 * Features:
 * - Observes all elements with .stat-card class
 * - Observes all elements with loading="lazy" attribute
 * - 0.1 threshold and rootMargin offset for early triggering
 * - Adds .animated class on intersection with setTimeout for data-animate delay
 * - Removes loading attribute and adds fade-in class for lazy elements
 * - Sets animationDelay style property dynamically based on data-animate attribute
 * - Unobserves after animation triggers to prevent re-animation
 * - Respects prefers-reduced-motion
 *
 * @param enabled - Whether the hook should be active
 *
 * @example
 * ```tsx
 * useStatCardAnimation(true); // Enables animation for all observable elements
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

    // Find all stat card elements with data-animate attribute
    const statCards = document.querySelectorAll('.stat-card[data-animate]');

    // Find all elements with loading="lazy" attribute
    const lazyElements = document.querySelectorAll('[loading="lazy"]');

    if (statCards.length === 0 && lazyElements.length === 0) {
      return;
    }

    // Create IntersectionObserver with 0.1 threshold and rootMargin offset
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;

            // Check if this is a stat card with animation index
            if (element.classList.contains('stat-card')) {
              const delayIndex = parseInt(element.getAttribute('data-animate') || '0', 10);

              // Calculate delay: 0ms, 100ms, 200ms, etc.
              const delay = delayIndex * 100;

              // Use setTimeout to add .animated class with staggered delay
              setTimeout(() => {
                element.classList.add('animated');
              }, delay);
            }

            // Check if this is a lazy element (Feature #178)
            if (element.hasAttribute('loading')) {
              // Remove loading attribute
              element.removeAttribute('loading');

              // Add fade-in class
              element.classList.add('fade-in');
            }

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

    // Observe all lazy elements
    lazyElements.forEach((element) => {
      observer.observe(element);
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
