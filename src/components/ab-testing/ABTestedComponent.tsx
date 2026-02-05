'use client';

/**
 * ABTestedComponent
 *
 * A wrapper component that renders different content based on A/B test assignment
 *
 * Usage:
 * ```tsx
 * <ABTestedComponent
 *   experimentName="hero-cta-text"
 *   variants={{
 *     control: <Button>Get Started</Button>,
 *     'variant-a': <Button>Start Your Recovery</Button>,
 *     'variant-b': <Button>Claim Your Funds</Button>,
 *   }}
 * />
 * ```
 */

import React from 'react';
import { assignVariant, getVariant } from '@/lib/ab-testing';

export interface VariantMap {
  [variant: string]: React.ReactNode;
  default?: React.ReactNode;
}

interface ABTestedComponentProps {
  experimentName: string;
  variants: VariantMap;
  fallback?: React.ReactNode;
  loading?: React.ReactNode;
}

export function ABTestedComponent({
  experimentName,
  variants,
  fallback = null,
  loading = null,
}: ABTestedComponentProps) {
  const [variant, setVariant] = React.useState<string | null>(null);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);

    // Get or assign variant
    const assignedVariant = assignVariant(experimentName);
    setVariant(assignedVariant);

    // Log for debugging
    if (process.env.NODE_ENV === 'development' && assignedVariant) {
      console.log(`[A/B Test] ${experimentName}: showing ${assignedVariant}`);
    }
  }, [experimentName]);

  // Avoid hydration mismatch
  if (!isClient) {
    return <>{loading || fallback}</>;
  }

  // User not in experiment
  if (variant === null) {
    return <>{fallback}</>;
  }

  // Show the assigned variant
  const content = variants[variant];

  if (!content) {
    console.warn(`[A/B Test] Variant "${variant}" not found in variants map for "${experimentName}"`);
    return <>{variants.default || fallback}</>;
  }

  return <>{content}</>;
}

/**
 * Hook for using A/B test assignments in components
 */
export function useABTest(experimentName: string) {
  const [variant, setVariant] = React.useState<string | null>(null);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
    const assignedVariant = assignVariant(experimentName);
    setVariant(assignedVariant);
  }, [experimentName]);

  const trackConversion = React.useCallback(
    (conversionType: string, value?: number) => {
      if (!variant) return;

      // Dynamic import to avoid server-side issues
      import('@/lib/ab-testing').then(({ trackConversion: track }) => {
        track(experimentName, conversionType, value);
      });
    },
    [experimentName, variant]
  );

  return {
    variant,
    isInExperiment: variant !== null,
    isClient,
    trackConversion,
  };
}

/**
 * A simpler wrapper for conditional rendering
 *
 * Usage:
 * ```tsx
 * <ShowForVariant experimentName="hero-cta-text" variant="variant-a">
 *   <SpecialCTA />
 * </ShowForVariant>
 * ```
 */
interface ShowForVariantProps {
  experimentName: string;
  variant: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function ShowForVariant({
  experimentName,
  variant: targetVariant,
  children,
  fallback = null,
}: ShowForVariantProps) {
  const { variant, isInExperiment, isClient } = useABTest(experimentName);

  if (!isClient) return <>{fallback}</>;
  if (!isInExperiment) return <>{fallback}</>;
  if (variant !== targetVariant) return <>{fallback}</>;

  return <>{children}</>;
}

/**
 * Display current A/B test assignments (for debugging)
 */
export function ABTestDebug() {
  const [assignments, setAssignments] = React.useState<{ [key: string]: string | null }>({});
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // Load all assignments
      const loadAssignments = () => {
        const assigns: { [key: string]: string | null } = {};
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith('ab-test-')) {
            const experimentName = key.replace('ab-test-', '');
            assigns[experimentName] = localStorage.getItem(key);
          }
        }
        setAssignments(assigns);
      };

      loadAssignments();
      window.addEventListener('storage', loadAssignments);
      return () => window.removeEventListener('storage', loadAssignments);
    }
  }, []);

  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setShow(!show)}
        className="bg-yellow-500 text-black px-3 py-2 rounded-lg shadow-lg text-sm font-mono"
      >
        {show ? 'Hide' : 'Show'} A/B Tests
      </button>

      {show && (
        <div className="absolute bottom-12 right-0 bg-white border-2 border-black rounded-lg p-4 shadow-xl w-80 max-h-96 overflow-auto">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-sm">A/B Test Assignments</h3>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-xs bg-red-500 text-white px-2 py-1 rounded"
            >
              Reset All
            </button>
          </div>

          {Object.keys(assignments).length === 0 ? (
            <p className="text-sm text-gray-500">No active experiments</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {Object.entries(assignments).map(([experiment, variant]) => (
                <li key={experiment} className="border-b pb-2">
                  <div className="font-mono text-xs text-gray-600">{experiment}</div>
                  <div className="font-semibold">
                    {variant === 'none' ? (
                      <span className="text-gray-400">Not in experiment</span>
                    ) : variant ? (
                      <span className="text-green-600">{variant}</span>
                    ) : (
                      <span className="text-gray-400">Unassigned</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-3 pt-2 border-t text-xs text-gray-500">
            User ID: {localStorage.getItem('ab-testing-user-id')?.slice(0, 20)}...
          </div>
        </div>
      )}
    </div>
  );
}
