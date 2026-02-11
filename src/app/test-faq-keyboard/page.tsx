/**
 * Test page for Feature #168 - FAQ Keyboard Accessibility
 *
 * This page tests keyboard navigation for FAQ accordions:
 * - Tab navigation through FAQ items
 * - Enter key to toggle FAQ
 * - Space key to toggle FAQ
 * - Focus indicators visible
 * - aria-expanded attributes update correctly
 */

import Script from 'next/script'

export default function TestFAQKeyboardPage() {
  return (
    <>
      <Script src="/lib/faq-accordion.js" strategy="afterInteractive" />

      <div className="container" style={{ padding: '40px 24px' }}>
        <h1 className="text-4xl font-bold mb-4">
          Feature Test: #168 - FAQ Keyboard Accessibility
        </h1>

        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl font-bold mb-4">What to Test</h2>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="font-bold text-lg mb-3">Keyboard Navigation Steps:</h3>
            <ol className="list-decimal list-inside space-y-2">
              <li>Press <kbd className="px-2 py-1 bg-gray-100 border rounded">Tab</kbd> to navigate to first FAQ question</li>
              <li>Verify focus indicator (blue outline) appears around button</li>
              <li>Press <kbd className="px-2 py-1 bg-gray-100 border rounded">Enter</kbd> to expand the FAQ</li>
              <li>Verify FAQ answer appears and aria-expanded="true"</li>
              <li>Press <kbd className="px-2 py-1 bg-gray-100 border rounded">Enter</kbd> again to collapse</li>
              <li>Press <kbd className="px-2 py-1 bg-gray-100 border rounded">Tab</kbd> to move to next FAQ</li>
              <li>Press <kbd className="px-2 py-1 bg-gray-100 border rounded">Space</kbd> to expand/collapse</li>
            </ol>
          </div>
        </div>

        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl font-bold mb-4">FAQ Accordion Test</h2>
          <p className="mb-6 text-gray-600">
            Use keyboard to interact with these FAQ items. Each button should be focusable
            and respond to Enter and Space keys.
          </p>

          <div className="faq-item">
            <button className="faq-question" aria-expanded="false">
              How do I navigate FAQs with keyboard?
            </button>
            <div className="faq-answer">
              <p>
                Use Tab to navigate between FAQ questions. When a question has focus,
                press Enter or Space to toggle it open or closed. This works for all
                keyboard users and is required for WCAG accessibility compliance.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question" aria-expanded="false">
              What keys are supported?
            </button>
            <div className="faq-answer">
              <p>
                The FAQ accordion supports the Enter key and Space key for toggling.
                Both keys should expand or collapse the FAQ item. The Space key
                includes preventDefault() to stop page scrolling.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question" aria-expanded="false">
              How can I tell which FAQ has focus?
            </button>
            <div className="faq-answer">
              <p>
                When you Tab to an FAQ button, you should see a blue outline
                (3px solid) around the button. This focus indicator is essential
                for keyboard users to know which element they're on.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question" aria-expanded="false">
              Do aria attributes update correctly?
            </button>
            <div className="faq-answer">
              <p>
                Yes! When you expand an FAQ, the button's aria-expanded attribute
                changes to "true". When you collapse it, it changes to "false".
                Screen readers use this to announce the state to blind users.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question" aria-expanded="false">
              What happens when I open a new FAQ?
            </button>
            <div className="faq-answer">
              <p>
                The accordion behavior ensures only one FAQ is open at a time. When
                you open a new FAQ, all other FAQs automatically close. This keeps
                the interface clean and focused.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question" aria-expanded="false">
              Is this accessible for screen readers?
            </button>
            <div className="faq-answer">
              <p>
                Yes! The FAQ buttons use semantic HTML with proper ARIA attributes.
                The aria-expanded attribute tells screen readers whether each FAQ is
                open or closed. The buttons are focusable and work with keyboard.
              </p>
            </div>
          </div>
        </div>

        {/* Verification Checklist */}
        <section className="max-w-3xl mt-16 p-6 bg-green-50 rounded-lg border-2 border-green-200">
          <h2 className="text-2xl font-bold mb-4 text-green-900">
            ✅ Verification Checklist - Feature #168
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check1" className="mt-1" />
              <label htmlFor="check1" className="flex-1">
                <strong>Tab Navigation:</strong> Can Tab through all FAQ buttons in sequence
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check2" className="mt-1" />
              <label htmlFor="check2" className="flex-1">
                <strong>Focus Indicator:</strong> Blue outline (3px) appears on focused button
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check3" className="mt-1" />
              <label htmlFor="check3" className="flex-1">
                <strong>Enter Key:</strong> Pressing Enter expands/collapses FAQ
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check4" className="mt-1" />
              <label htmlFor="check4" className="flex-1">
                <strong>Space Key:</strong> Pressing Space expands/collapses FAQ (no scroll)
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check5" className="mt-1" />
              <label htmlFor="check5" className="flex-1">
                <strong>aria-expanded="false:</strong> Closed FAQs have aria-expanded="false"
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check6" className="mt-1" />
              <label htmlFor="check6" className="flex-1">
                <strong>aria-expanded=true:</strong> Open FAQs have aria-expanded="true"
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check7" className="mt-1" />
              <label htmlFor="check7" className="flex-1">
                <strong>Accordion Behavior:</strong> Opening one FAQ closes all others
              </label>
            </div>
            <div className="flex items-start gap-3">
              <input type="checkbox" id="check8" className="mt-1" />
              <label htmlFor="check8" className="flex-1">
                <strong>Keyboard-Only:</strong> Can navigate entire FAQ without mouse
              </label>
            </div>
          </div>
        </section>

        {/* Technical Implementation Details */}
        <section className="max-w-3xl mt-12 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">
            Technical Implementation
          </h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-bold text-lg mb-2">Event Listeners</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li><code>keydown</code> event listener on each .faq-question button</li>
                <li>Checks for <code>e.key === 'Enter'</code> or <code>e.key === ' '</code></li>
                <li>Calls <code>preventDefault()</code> for Space key to prevent page scroll</li>
                <li>Triggers <code>button.click()</code> to toggle FAQ</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">ARIA Attributes</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li><code>aria-expanded="false"</code> when FAQ is closed</li>
                <li><code>aria-expanded="true"</code> when FAQ is open</li>
                <li>Attribute updates on every toggle</li>
                <li>Screen readers announce state changes</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Focus Management</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li><code>focus-visible</code> pseudo-class for indicator</li>
                <li><code>outline: 3px solid</code> with primary color</li>
                <li><code>outline-offset: 2px</code> for spacing</li>
                <li>Only visible for keyboard navigation (not mouse clicks)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Browser Testing</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>Chrome/Edge: Full keyboard support</li>
                <li>Firefox: Full keyboard support</li>
                <li>Safari: Full keyboard support</li>
                <li>Mobile: Touch + keyboard (Bluetooth keyboard) support</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
