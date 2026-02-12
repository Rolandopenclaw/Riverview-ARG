'use client';

import { motion, Variants } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Page transition variants for smooth animations between routes
 */
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1.0], // Ease-out cubic
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1.0], // Ease-out cubic
    },
  },
};

/**
 * Slide transition variants (alternative animation style)
 */
export const slideVariants: Variants = {
  initial: {
    opacity: 0,
    x: 50,
  },
  enter: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
  exit: {
    opacity: 0,
    x: -50,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

/**
 * Fade-only transition variants (minimal animation)
 */
export const fadeVariants: Variants = {
  initial: {
    opacity: 0,
  },
  enter: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'linear',
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: 'linear',
    },
  },
};

interface PageTransitionProps {
  children: React.ReactNode;
  variants?: 'fade' | 'slide' | 'default';
  className?: string;
}

/**
 * PageTransition component
 *
 * Wraps page content with smooth enter/exit animations.
 * Respects user's prefers-reduced-motion preference.
 *
 * @example
 * ```tsx
 * <PageTransition variants="default">
 *   <YourPageContent />
 * </PageTransition>
 * ```
 */
export function PageTransition({
  children,
  variants = 'default',
  className = '',
}: PageTransitionProps) {
  const [shouldAnimate, setShouldAnimate] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setShouldAnimate(!mediaQuery.matches);

    const handleChange = () => {
      setShouldAnimate(!mediaQuery.matches);
    };

    // Add event listener for changes in motion preference
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Prevent hydration mismatch by rendering consistently on server and client
  // Only render motion.div after client-side mount
  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  // If user prefers reduced motion, don't animate
  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  // Select the appropriate variant
  const selectedVariants = {
    default: pageVariants,
    slide: slideVariants,
    fade: fadeVariants,
  }[variants];

  return (
    <motion.div
      initial="initial"
      animate="enter"
      exit="exit"
      variants={selectedVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
