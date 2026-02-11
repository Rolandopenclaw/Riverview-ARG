/**
 * Test page for Features #158 and #167
 *
 * Tests:
 * - Feature #158: Two-column 65/35 layout
 * - Feature #167: FAQ accordion JavaScript
 */

import Script from 'next/script'

export default function TestLayoutFeatures() {
  return (
    <>
      <Script src="/lib/faq-accordion.js" strategy="afterInteractive" />

      <div className="container" style={{ padding: '40px 24px' }}>
        <h1 className="text-4xl font-bold mb-8">Feature Test: #158 & #167</h1>

        {/* Feature #158 Test: Two-Column Layout */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4">Feature #158: Two-Column 65/35 Layout</h2>
          <p className="mb-4 text-gray-600">
            This section uses the .two-column-layout class with a 65fr/35fr split on desktop (1024px+).
          </p>

          <div className="two-column-layout">
            <div className="two-column-layout__main bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Main Content (65%)</h3>
              <p className="text-gray-700">
                This is the main content area that takes up 65% of the width on desktop.
                On mobile devices, this stacks above the sidebar content.
              </p>
              <ul className="list-disc list-inside mt-4 space-y-2">
                <li>Responsive grid layout</li>
                <li>65fr width on desktop</li>
                <li>Stacks on mobile</li>
                <li>32px gap between columns</li>
              </ul>
            </div>

            <div className="two-column-layout__sidebar bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Sidebar (35%)</h3>
              <p className="text-gray-700">
                This is the sidebar area that takes up 35% of the width on desktop.
                On mobile devices, this stacks below the main content.
              </p>
            </div>
          </div>
        </section>

        {/* Feature #167 Test: FAQ Accordion */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Feature #167: FAQ Accordion JavaScript</h2>
          <p className="mb-4 text-gray-600">
            Click or use Tab + Enter/Space to interact with these FAQ items.
            Only one FAQ can be open at a time.
          </p>

          <div className="max-w-3xl">
            <div className="faq-item">
              <button className="faq-question" aria-expanded="false">
                What does the two-column layout do?
              </button>
              <div className="faq-answer">
                <p>
                  The two-column layout creates a 65/35 split between main content and sidebar.
                  On desktop (1024px+), main content gets 65% width and sidebar gets 35%.
                  On mobile, the columns stack vertically for better readability.
                </p>
              </div>
            </div>

            <div className="faq-item">
              <button className="faq-question" aria-expanded="false">
                How does the FAQ accordion work?
              </button>
              <div className="faq-answer">
                <p>
                  The FAQ accordion uses vanilla JavaScript to handle click and keyboard events.
                  When you click a question, all other FAQs close and the selected one opens.
                  The aria-expanded attribute updates for screen readers.
                </p>
              </div>
            </div>

            <div className="faq-item">
              <button className="faq-question" aria-expanded="false">
                What keyboard keys are supported?
              </button>
              <div className="faq-answer">
                <p>
                  You can use Tab to navigate between FAQ questions, and Enter or Space
                  to toggle them open/closed. This ensures full keyboard accessibility
                  for users who cannot use a mouse or touch screen.
                </p>
              </div>
            </div>

            <div className="faq-item">
              <button className="faq-question" aria-expanded="false">
                Is this responsive design?
              </button>
              <div className="faq-answer">
                <p>
                  Yes! Both features are fully responsive. The two-column layout stacks
                  on mobile devices, and the FAQ accordion works seamlessly across
                  all screen sizes with touch-friendly 44px minimum tap targets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Verification Checklist */}
        <section className="mt-16 p-6 bg-green-50 rounded-lg border-2 border-green-200">
          <h2 className="text-2xl font-bold mb-4 text-green-900">✅ Verification Checklist</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-lg mb-2">Feature #158: Two-Column Layout</h3>
              <ul className="space-y-1">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>CSS grid with display: grid</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>grid-template-columns: 1fr on mobile</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>grid-template-columns: 65fr 35fr at 1024px</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>gap of var(--spacing-8) (32px)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>align-items: start</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>min-width: 0 on child columns</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Feature #167: FAQ Accordion</h3>
              <ul className="space-y-1">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Selects all .faq-question buttons</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Click event listener on each button</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Close all other items when one opens</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Set aria-expanded on all buttons</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Toggle .active class on clicked item</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Support Enter and Space keys</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
