"use client";

import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

/**
 * BackToTop Component - Feature #57
 * Feature #193: Repositioned to bottom-left to avoid chat overlap
 * Feature #222: Repositioned to middle-right (same side as chat widget)
 *
 * Floating button that appears after scrolling down, allowing users to
 * quickly return to the top of the page. Improves navigation on long pages.
 *
 * Features:
 * - Shows after scrolling 500px
 * - Feature #222: Fixed position at middle RIGHT (same side as chat button)
 * - Safe-area-inset support for notched devices
 * - Smooth scroll animation
 * - Respects prefers-reduced-motion
 * - Keyboard accessible
 * - ARIA labeled for screen readers
 * - Feature #193: Same size as chat button (56x56px - w-14 h-14)
 */
export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  /**
   * Show button after scrolling 500px
   */
  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when scrolled 500px or more
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", toggleVisibility, { passive: true });

    // Check initial scroll position
    toggleVisibility();

    // Cleanup on unmount
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  /**
   * Scroll to top smoothly on click
   */
  const scrollToTop = () => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Instant scroll for users who prefer reduced motion
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      // Smooth scroll for everyone else
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Don't render if not visible
  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        // Feature #222: Fixed positioning at middle RIGHT (same side as chat button)
        "fixed bottom-[30vh] right-6 z-40",
        // Safe area insets for notched devices (Feature #33)
        "pb-[env(safe-area-inset-bottom,24px)]",
        "pr-[env(safe-area-inset-right,24px)]",
        // Button styling
        "inline-flex items-center justify-center",
        "rounded-full shadow-lg",
        "bg-primary text-primary-foreground",
        "hover:bg-primary/90",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        // Transition animation (Feature #50)
        "transition-all duration-300 ease-out",
        // Hover effects
        "hover:scale-110 hover:shadow-xl",
        // Feature #193: Match chat button size (56x56px - w-14 h-14)
        "w-14 h-14",
        // Fade in animation
        "animate-in fade-in slide-in-from-bottom-4"
      )}
      aria-label="Back to top"
      title="Back to top"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
