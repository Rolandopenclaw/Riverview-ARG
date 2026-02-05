/**
 * A/B Testing Framework
 *
 * A lightweight, privacy-friendly A/B testing system that:
 * - Assigns users to variants consistently
 * - Stores assignments in localStorage for persistence
 * - Integrates with analytics for tracking
 * - Supports feature flags
 *
 * No external dependencies required - uses localStorage and crypto API
 */

export type Variant = string;

export interface Experiment {
  name: string;
  variants: Variant[];
  percentage: number; // 0-100, what % of users see this experiment
  startDate?: string;
  endDate?: string;
}

export interface ExperimentConfig {
  [key: string]: Experiment;
}

/**
 * Default experiment configurations
 */
export const DEFAULT_EXPERIMENTS: ExperimentConfig = {
  'hero-cta-text': {
    name: 'hero-cta-text',
    variants: ['control', 'variant-a', 'variant-b'],
    percentage: 100, // Roll out to 100% of users
  },
  'card-layout': {
    name: 'card-layout',
    variants: ['control', 'variant-a', 'variant-b'],
    percentage: 100,
  },
  'conversion-demo': {
    name: 'conversion-demo',
    variants: ['control', 'variant-a', 'variant-b'],
    percentage: 100,
  },
  'form-placement': {
    name: 'form-placement',
    variants: ['inline', 'sticky-button', 'slide-in'],
    percentage: 50, // Only show to 50% of users
  },
  'trust-badge-style': {
    name: 'trust-badge-style',
    variants: ['minimal', 'detailed', 'icons-only'],
    percentage: 33,
  },
};

/**
 * Generate a consistent hash for a user + experiment combination
 * This ensures the same user always sees the same variant
 */
function getBucket(userId: string, experimentName: string): number {
  const input = `${userId}-${experimentName}`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Get or generate a user ID for A/B testing
 * Stored in localStorage for persistence across sessions
 */
export function getUserId(): string {
  if (typeof window === 'undefined') return 'server';

  let userId = localStorage.getItem('ab-testing-user-id');
  if (!userId) {
    // Generate a random user ID
    userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('ab-testing-user-id', userId);
  }
  return userId;
}

/**
 * Assign a user to a variant for an experiment
 * Returns null if user is not in the experiment bucket
 */
export function assignVariant(
  experimentName: string,
  experiments: ExperimentConfig = DEFAULT_EXPERIMENTS
): Variant | null {
  if (typeof window === 'undefined') return null;

  const experiment = experiments[experimentName];
  if (!experiment) {
    console.warn(`Experiment "${experimentName}" not found`);
    return null;
  }

  // Check if user is already assigned to this experiment
  const storageKey = `ab-test-${experimentName}`;
  const storedVariant = localStorage.getItem(storageKey);
  if (storedVariant) {
    return storedVariant;
  }

  // Check if user is in the experiment bucket
  const userId = getUserId();
  const bucket = getBucket(userId, experimentName);
  const isInExperiment = (bucket % 100) < experiment.percentage;

  if (!isInExperiment) {
    localStorage.setItem(storageKey, 'none');
    return null;
  }

  // Assign to a variant
  const variantIndex = bucket % experiment.variants.length;
  const variant = experiment.variants[variantIndex];

  // Store the assignment
  localStorage.setItem(storageKey, variant);

  // Track the assignment (will be picked up by analytics)
  trackExperimentAssignment(experimentName, variant);

  return variant;
}

/**
 * Get the current variant for an experiment without assigning
 */
export function getVariant(
  experimentName: string,
  experiments: ExperimentConfig = DEFAULT_EXPERIMENTS
): Variant | null {
  if (typeof window === 'undefined') return null;

  const storageKey = `ab-test-${experimentName}`;
  const storedVariant = localStorage.getItem(storageKey);

  if (storedVariant === 'none') return null;
  return storedVariant || null;
}

/**
 * Manually set a variant (for testing or previewing)
 */
export function setVariant(experimentName: string, variant: Variant | null): void {
  if (typeof window === 'undefined') return;

  const storageKey = `ab-test-${experimentName}`;
  if (variant === null) {
    localStorage.removeItem(storageKey);
  } else {
    localStorage.setItem(storageKey, variant);
  }
}

/**
 * Reset all A/B test assignments
 */
export function resetAllAssignments(): void {
  if (typeof window === 'undefined') return;

  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith('ab-test-')) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach(key => localStorage.removeItem(key));
}

/**
 * Track experiment assignment
 * This sends an event to analytics that can be used for reporting
 */
export function trackExperimentAssignment(experimentName: string, variant: string): void {
  if (typeof window === 'undefined') return;

  // Send to Google Analytics 4
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', 'ab_test_assignment', {
      experiment_name: experimentName,
      variant: variant,
      non_interaction: true,
    });
  }

  // Log for debugging
  if (process.env.NODE_ENV === 'development') {
    console.log(`[A/B Test] Assigned to ${experimentName}: ${variant}`);
  }
}

/**
 * Track a conversion event
 * Call this when a user completes a conversion action
 */
export function trackConversion(
  experimentName: string,
  conversionType: string,
  value?: number
): void {
  if (typeof window === 'undefined') return;

  const variant = getVariant(experimentName);
  if (!variant) return;

  // Send to Google Analytics 4
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', 'ab_test_conversion', {
      experiment_name: experimentName,
      variant: variant,
      conversion_type: conversionType,
      value: value,
    });
  }

  // Log for debugging
  if (process.env.NODE_ENV === 'development') {
    console.log(`[A/B Test] Conversion tracked for ${experimentName} (${variant}): ${conversionType}`);
  }
}

/**
 * Get all active experiment assignments
 */
export function getAllAssignments(experiments: ExperimentConfig = DEFAULT_EXPERIMENTS): {
  [key: string]: Variant | null;
} {
  if (typeof window === 'undefined') return {};

  const assignments: { [key: string]: Variant | null } = {};

  Object.keys(experiments).forEach(experimentName => {
    assignments[experimentName] = getVariant(experimentName, experiments);
  });

  return assignments;
}

/**
 * Hook for React components to use A/B testing
 */
export function useExperiment(experimentName: string) {
  const [variant, setVariantState] = React.useState<Variant | null>(null);

  React.useEffect(() => {
    // Assign variant on mount
    const assignedVariant = assignVariant(experimentName);
    setVariantState(assignedVariant);

    // Listen for storage changes (for debugging across tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `ab-test-${experimentName}`) {
        setVariantState(e.newValue === 'none' ? null : e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [experimentName]);

  return {
    variant,
    isInExperiment: variant !== null,
    trackConversion: (conversionType: string, value?: number) =>
      trackConversion(experimentName, conversionType, value),
  };
}

// Import React for the hook
import React from 'react';
