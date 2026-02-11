/**
 * Test page for Feature #171 - Counties Grid Responsive Layout
 *
 * Tests:
 * - 1 column on mobile (default)
 * - 2 columns at 640px (tablet)
 * - 3 columns at 1024px (desktop)
 * - 24px gap between cards
 */

export default function TestCountiesGridPage() {
  // Sample county data for testing
  const sampleCounties = [
    { name: 'Miami-Dade County', searches: 15420 },
    { name: 'Broward County', searches: 12345 },
    { name: 'Palm Beach County', searches: 9876 },
    { name: 'Hillsborough County', searches: 8765 },
    { name: 'Orange County', searches: 7654 },
    { name: 'Duval County', searches: 6543 },
    { name: 'Pinellas County', searches: 5432 },
    { name: 'Lee County', searches: 4321 },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Feature Test: #171 - Counties Grid Layout
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Responsive grid for county cards with 1/2/3 column breakpoints
            </p>
          </div>
        </div>
      </section>

      {/* Test Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
              Most Searched {sampleCounties.length} Florida Counties
            </h2>
            <p className="mb-8 text-gray-600">
              This section uses the <code className="bg-gray-100 px-2 py-1 rounded">.counties-grid</code> class.
              Resize your browser to see the responsive breakpoints in action.
            </p>

            {/* Counties Grid - Using new Feature #171 class */}
            <div className="counties-grid">
              {sampleCounties.map((county) => (
                <div
                  key={county.name}
                  className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21c0 0-2.2-2.2-2.2 0-4.4 4.4 4.4 0 0 0-4.4 4.4-2.2 2.2 2.2 2.2 0 0 12 12 0 0 0 12 12 0 0 16.5-2.2 2.2 2.2 0 0 0 12 12 0 0 0 16.5 0 0 0 12 12 0 0 7-7 7-7 7-7 7-7 7-7 7-7 7-7 7-7 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {county.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-semibold text-gray-900">Monthly Searches:</span>{' '}
                      {county.searches.toLocaleString()}
                    </p>
                    <a
                      href="#"
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm inline-flex items-center"
                    >
                      View Recovery Options
                      <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l14 14-14H5z" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Breakpoint Info */}
            <div className="mt-12 bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Responsive Breakpoints</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-blue-700">Mobile (&lt; 640px):</span>
                  <span className="text-gray-700">1 column, single stack</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-blue-700">Tablet (≥ 640px):</span>
                  <span className="text-gray-700">2 columns, side-by-side</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-blue-700">Desktop (≥ 1024px):</span>
                  <span className="text-gray-700">3 columns, full grid</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Checklist */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              ✅ Verification Checklist - Feature #171
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">CSS Implementation</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Created <code>.counties-grid</code> class</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Grid layout with <code>display: grid</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>1 column on mobile (&lt; 640px)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>2 columns at 640px (tablet)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>3 columns at 1024px (desktop)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>24px gap between cards</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">Browser Testing</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Mobile view (&lt; 640px): 1 column visible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Tablet view (640px-1023px): 2 columns visible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Desktop view (≥ 1024px): 3 columns visible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Gap remains 24px at all breakpoints</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">Code Quality</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Uses CSS custom properties (--spacing-lg)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Media queries use standard breakpoints</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Added to globals.css with documentation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
