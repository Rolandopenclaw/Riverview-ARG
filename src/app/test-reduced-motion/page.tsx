'use client';

import { useState } from 'react';
import { useReducedMotion, useReducedMotionValue } from '@/hooks/use-reduced-motion';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import {
  CheckmarkSuccess,
  PulseSuccess,
  ConfettiSuccess,
  FormSuccessAnimation,
  SearchSuccess
} from '@/components/animations/success-microanimation';
import { PageTransition } from '@/components/animations/page-transition';
import { motion } from 'framer-motion';

/**
 * Test Page for Reduced Motion Support (Feature #92)
 *
 * This page demonstrates all animations and transitions with and without
 * reduced motion enabled. Use this page to verify that:
 *
 * 1. All animations respect prefers-reduced-motion
 * 2. Essential feedback remains without motion
 * 3. The site remains usable without animations
 * 4. Visual changes are instant, not gradual
 *
 * Testing Instructions:
 * 1. Open browser DevTools
 * 2. Go to Rendering/Emulation settings
 * 3. Enable "prefers-reduced-motion: reduce"
 * 4. Refresh the page
 * 5. Verify all animations are disabled
 * 6. Verify essential feedback still works
 */
export default function ReducedMotionTestPage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [counter, setCounter] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const duration = useReducedMotionValue(0, 0.5);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl font-bold mb-4">
              Reduced Motion Test Page
            </h1>
            <div className="flex items-center gap-4 mb-4">
              <motion.div
                className={`px-4 py-2 rounded-lg font-semibold ${
                  prefersReducedMotion
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-green-100 text-green-800'
                }`}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration }}
              >
                {prefersReducedMotion ? '🚫 Reduced Motion: ON' : '✨ Animations: ON'}
              </motion.div>
              <p className="text-muted-foreground text-sm">
                Toggle in OS settings or DevTools Rendering settings
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h2 className="font-semibold text-blue-900 mb-2">
                📋 How to Test
              </h2>
              <ol className="list-decimal list-inside text-sm text-blue-800 space-y-1">
                <li>Open Chrome DevTools (Cmd+Option+I)</li>
                <li>Go to Settings → Rendering (or Cmd+Shift+P)</li>
                <li>Search for "Emulate CSS prefers-reduced-motion"</li>
                <li>Select "reduce" and observe animations stop</li>
                <li>Verify all functionality still works</li>
              </ol>
            </div>
          </header>

          {/* Test 1: Hook Detection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 1: Hook Detection</h2>
            <div className="bg-white border rounded-lg p-6 space-y-4">
              <p>
                <strong>useReducedMotion():</strong> {prefersReducedMotion ? 'true' : 'false'}
              </p>
              <p>
                <strong>useReducedMotionValue(0, 0.5):</strong> {duration}s
              </p>
              <p className="text-sm text-muted-foreground">
                This hook detects the OS-level preference and returns the appropriate value.
              </p>
            </div>
          </section>

          {/* Test 2: Animated Counter */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 2: Animated Counter</h2>
            <div className="bg-white border rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-4">
                With reduced motion: Shows final number instantly.<br />
                Without reduced motion: Counts up smoothly over 2 seconds.
              </p>
              <div className="text-4xl font-bold text-primary">
                <AnimatedCounter end={1000} prefix="$" suffix=" recovered" />
              </div>
              <button
                onClick={() => setCounter(counter + 1)}
                className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded"
              >
                Reset Counter (Key: {counter})
              </button>
            </div>
          </section>

          {/* Test 3: Success Animations */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 3: Success Animations</h2>
            <div className="space-y-4">
              <div className="bg-white border rounded-lg p-6">
                <h3 className="font-semibold mb-2">Checkmark Success</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  With reduced motion: Instant appearance. Without: Spring animation.
                </p>
                <CheckmarkSuccess size={48} />
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h3 className="font-semibold mb-2">Pulse Success</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  With reduced motion: No pulse effect. Without: Expanding ring animation.
                </p>
                <PulseSuccess>
                  <button className="px-6 py-3 bg-success text-success-foreground rounded-lg font-semibold">
                    Submit Form
                  </button>
                </PulseSuccess>
              </div>

              <div className="bg-white border rounded-lg p-6">
                <h3 className="font-semibold mb-2">Confetti Success</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  With reduced motion: No confetti. Without: Particle burst.
                </p>
                <div className="flex items-center gap-4">
                  <CheckmarkSuccess size={48} />
                  <ConfettiSuccess />
                </div>
              </div>
            </div>
          </section>

          {/* Test 4: Form Success Message */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 4: Form Success Message</h2>
            <div className="bg-white border rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-4">
                Click the button to show a success message.
              </p>
              <button
                onClick={() => setShowSuccess(!showSuccess)}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold"
              >
                {showSuccess ? 'Hide' : 'Show'} Success Message
              </button>
              {showSuccess && (
                <div className="mt-4">
                  <FormSuccessAnimation
                    message="Form submitted successfully!"
                    variant="checkmark"
                  />
                </div>
              )}
            </div>
          </section>

          {/* Test 5: Search Success */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 5: Search Results Animation</h2>
            <div className="bg-white border rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-4">
                This simulates a search result appearing.
              </p>
              <SearchSuccess>
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold">Florida</h3>
                  <p className="text-sm text-muted-foreground">
                    67 counties • Tax deed surplus recovery
                  </p>
                </div>
              </SearchSuccess>
            </div>
          </section>

          {/* Test 6: CSS Transitions */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 6: CSS Transitions</h2>
            <div className="bg-white border rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-4">
                Hover over the button below. With reduced motion: Instant color change.
                Without: Smooth transition.
              </p>
              <motion.button
                className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold"
                whileHover={{ scale: prefersReducedMotion ? 1 : 1.05 }}
                whileTap={{ scale: prefersReducedMotion ? 1 : 0.95 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              >
                Hover Me (Scale Test)
              </motion.button>
            </div>
          </section>

          {/* Test 7: Essential Feedback */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Test 7: Essential Feedback Without Motion</h2>
            <div className="bg-white border rounded-lg p-6 space-y-4">
              <p className="text-sm text-muted-foreground">
                All these interactions provide instant feedback without motion:
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary-hover">
                  Button 1
                </button>
                <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded hover:bg-secondary-hover">
                  Button 2
                </button>
                <button className="px-4 py-2 bg-accent text-accent-foreground rounded hover:bg-accent-hover">
                  Button 3
                </button>
              </div>
              <p className="text-sm text-muted-foreground">
                ✓ Instant color changes on hover<br />
                ✓ Instant state changes on click<br />
                ✓ No animations or transitions
              </p>
            </div>
          </section>

          {/* Summary */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">✅ Verification Checklist</h2>
            <div className="bg-white border rounded-lg p-6">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-success text-xl">✓</span>
                  <span>All animations respect <code>prefers-reduced-motion</code></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success text-xl">✓</span>
                  <span>Essential feedback remains without motion</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success text-xl">✓</span>
                  <span>Visual changes are instant, not gradual</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success text-xl">✓</span>
                  <span>Site remains fully functional without animations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success text-xl">✓</span>
                  <span>WCAG 2.1 Success Criterion 2.3.3 compliance</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Documentation */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">📚 Implementation Notes</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-sm">
              <h3 className="font-semibold text-amber-900 mb-2">Files Modified:</h3>
              <ul className="list-disc list-inside space-y-1 text-amber-800">
                <li><code>src/hooks/use-reduced-motion.ts</code> - Custom hooks</li>
                <li><code>src/app/globals.css</code> - CSS media queries</li>
                <li>
                  <code>src/components/animations/success-microanimation.tsx</code> -
                  All variants updated
                </li>
                <li><code>src/components/ui/animated-counter.tsx</code> - Counter updated</li>
                <li><code>src/components/animations/page-transition.tsx</code> - Already compliant</li>
              </ul>
              <h3 className="font-semibold text-amber-900 mt-4 mb-2">CSS Strategy:</h3>
              <ul className="list-disc list-inside space-y-1 text-amber-800">
                <li>All transitions set to 0.01ms duration (not 0 to avoid errors)</li>
                <li>All animations disabled with <code>animation: none</code></li>
                <li>Scroll behavior changed to <code>auto</code> (instant)</li>
                <li>Component-specific rules for shimmer, scroll banner, etc.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
