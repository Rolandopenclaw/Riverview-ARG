'use client';

import { useEffect, useState } from 'react';

/**
 * useReducedMotion Hook
 *
 * Detects if the user prefers reduced motion via the `prefers-reduced-motion`
 * media query. This is essential for accessibility, as some users experience
 * motion sickness, vestibular disorders, or other issues with animations.
 *
 * @returns boolean - true if user prefers reduced motion, false otherwise
 *
 * @example
 * ```tsx
 * const prefersReducedMotion = useReducedMotion();
 *
 * return (
 *   <motion.div
 *     animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
 *   />
 * );
 * ```
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Initial check
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes in motion preference
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * useReducedMotionValue Hook
 *
 * Returns one of two values based on the user's motion preference.
 * Useful for conditional animation configurations.
 *
 * @param reducedValue - Value to use when user prefers reduced motion
 * @param animatedValue - Value to use when user prefers motion
 * @returns The appropriate value based on motion preference
 *
 * @example
 * ```tsx
 * const duration = useReducedMotionValue(0, 0.5);
 * const easing = useReducedMotionValue('linear', 'ease-in-out');
 *
 * return (
 *   <motion.div
 *     transition={{ duration, ease: easing }}
 *   />
 * );
 * ```
 */
export function useReducedMotionValue<T>(
  reducedValue: T,
  animatedValue: T
): T {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? reducedValue : animatedValue;
}
