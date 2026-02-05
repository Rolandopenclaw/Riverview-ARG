'use client';

import { PageTransition } from '@/components/animations/page-transition';
import { usePathname } from 'next/navigation';

/**
 * Template component for page transitions
 *
 * This wraps all pages with the PageTransition component.
 * Unlike layout.tsx, this component remounts on route changes,
 * which allows enter/exit animations to work properly.
 *
 * The template component is a special Next.js component that:
 * - Wraps each page and its layout
 * - Remounts on navigation (unlike layout which persists)
 * - Perfect for animations that need to reset on route changes
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Use fade variant for smoother, less distracting transitions
  // This prevents motion sickness while still providing visual feedback
  const getTransitionVariant = (path: string): 'fade' | 'slide' | 'default' => {
    // Use minimal animations for forms to avoid distraction
    if (path.includes('/contact') || path.includes('/eligibility-checker')) {
      return 'fade';
    }

    // Use default transitions for most pages
    return 'fade';
  };

  const variant = getTransitionVariant(pathname);

  return (
    <PageTransition variants={variant}>
      {children}
    </PageTransition>
  );
}
