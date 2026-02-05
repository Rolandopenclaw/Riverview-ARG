'use client';

/**
 * Analytics Test Page
 *
 * This page tests all event tracking functionality for Feature #86.
 * Open the browser console to see debug logs for each tracked event.
 *
 * Feature #86: Event tracking for key interactions
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  trackSearch,
  trackCTAClick,
  trackFormSubmission,
  trackFormFieldInteraction,
  trackStateSelection,
  trackCountySelection,
  trackScrollDepth,
  trackPhoneClick,
  trackEmailClick,
  trackFAQInteraction,
  trackFileDownload,
  debugGA4Event,
  isGA4Configured,
} from '@/lib/ga4';

export default function AnalyticsTestPage() {
  const [ga4Status, setGa4Status] = useState<string>('Checking...');

  // Check GA4 configuration on mount
  useState(() => {
    const configured = isGA4Configured();
    setGa4Status(configured ? '✅ Configured' : '❌ Not Configured');
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Analytics Event Testing - Feature #86
          </h1>

          {/* GA4 Status */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h2 className="text-lg font-semibold text-blue-900 mb-2">
              GA4 Configuration Status
            </h2>
            <p className="text-blue-800 font-mono">
              {ga4Status}
            </p>
            <p className="text-sm text-blue-600 mt-2">
              Check the browser console for debug logs (only in development mode)
            </p>
          </div>

          {/* Test Instructions */}
          <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h2 className="text-lg font-semibold text-yellow-900 mb-2">
              Testing Instructions
            </h2>
            <ol className="list-decimal list-inside text-yellow-800 space-y-1">
              <li>Open browser DevTools (F12)</li>
              <li>Go to the Console tab</li>
              <li>Click each test button below</li>
              <li>Verify the event appears in console with [GA4 Debug] prefix</li>
              <li>Check GA4 Realtime dashboard to confirm events are received</li>
            </ol>
          </div>

          {/* Test Categories */}
          <div className="space-y-8">
            {/* Search Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm">1</span>
                Search Tracking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => {
                    trackSearch('Florida', 1);
                    alert('Tracked: search for "Florida" with 1 result');
                  }}
                  variant="default"
                >
                  Track Search Query
                </Button>
                <Button
                  onClick={() => {
                    trackSearch('Texas', 5);
                    alert('Tracked: search for "Texas" with 5 results');
                  }}
                  variant="default"
                >
                  Track Search with Multiple Results
                </Button>
              </div>
            </section>

            {/* State/County Selection */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">2</span>
                State/County Selection
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => {
                    trackStateSelection('Florida', 'FL');
                    alert('Tracked: Florida state selection');
                  }}
                  variant="default"
                >
                  Track State Selection
                </Button>
                <Button
                  onClick={() => {
                    trackCountySelection('Miami-Dade', 'FL');
                    alert('Tracked: Miami-Dade county selection');
                  }}
                  variant="default"
                >
                  Track County Selection
                </Button>
              </div>
            </section>

            {/* CTA Button Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm">3</span>
                CTA Button Tracking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  onClick={() => {
                    trackCTAClick('hero', 'Find Your State', '/states');
                    alert('Tracked: Hero CTA click');
                  }}
                  variant="cta"
                >
                  Track Hero CTA
                </Button>
                <Button
                  onClick={() => {
                    trackCTAClick('footer', 'Contact Us', '/contact');
                    alert('Tracked: Footer CTA click');
                  }}
                  variant="default"
                >
                  Track Footer CTA
                </Button>
                <Button
                  onClick={() => {
                    trackCTAClick('sidebar', 'Check Eligibility', '/eligibility');
                    alert('Tracked: Sidebar CTA click');
                  }}
                  variant="secondary"
                >
                  Track Sidebar CTA
                </Button>
              </div>
            </section>

            {/* Form Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm">4</span>
                Form Interaction Tracking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  onClick={() => {
                    trackFormSubmission('eligibility', 'test-form', true);
                    alert('Tracked: Successful form submission');
                  }}
                  variant="default"
                >
                  Track Form Success
                </Button>
                <Button
                  onClick={() => {
                    trackFormSubmission('eligibility', 'test-form', false);
                    alert('Tracked: Failed form submission');
                  }}
                  variant="destructive"
                >
                  Track Form Failure
                </Button>
                <Button
                  onClick={() => {
                    trackFormFieldInteraction('eligibility', 'email', 'change');
                    alert('Tracked: Form field interaction');
                  }}
                  variant="outline"
                >
                  Track Field Change
                </Button>
              </div>
            </section>

            {/* Scroll Depth Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm">5</span>
                Scroll Depth Tracking
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[25, 50, 75, 90, 100].map((depth) => (
                  <Button
                    key={depth}
                    onClick={() => {
                      trackScrollDepth(depth);
                      alert(`Tracked: Scroll depth ${depth}%`);
                    }}
                    variant="outline"
                  >
                    {depth}%
                  </Button>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Scroll depth is also tracked automatically as you scroll this page
              </p>
            </section>

            {/* Contact Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-sm">6</span>
                Contact Method Tracking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => {
                    trackPhoneClick('813-444-4241', 'header');
                    alert('Tracked: Phone number click');
                  }}
                  variant="default"
                >
                  Track Phone Click
                </Button>
                <Button
                  onClick={() => {
                    trackEmailClick('info@riverviewassetsrecoverygroup.com', 'footer');
                    alert('Tracked: Email click');
                  }}
                  variant="default"
                >
                  Track Email Click
                </Button>
              </div>
            </section>

            {/* FAQ Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">7</span>
                FAQ Interaction Tracking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => {
                    trackFAQInteraction('faq-1', 'What are surplus funds?', 'expand');
                    alert('Tracked: FAQ expand');
                  }}
                  variant="outline"
                >
                  Track FAQ Expand
                </Button>
                <Button
                  onClick={() => {
                    trackFAQInteraction('faq-1', 'What are surplus funds?', 'collapse');
                    alert('Tracked: FAQ collapse');
                  }}
                  variant="outline"
                >
                  Track FAQ Collapse
                </Button>
              </div>
            </section>

            {/* File Download Tracking */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-sm">8</span>
                File Download Tracking
              </h2>
              <Button
                onClick={() => {
                  trackFileDownload('surplus-funds-guide.pdf', 'pdf', '/downloads/guide.pdf');
                  alert('Tracked: PDF download');
                }}
                variant="default"
              >
                Track File Download
              </Button>
            </section>
          </div>

          {/* Automated Scroll Test Area */}
          <div className="mt-8 p-8 bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg">
            <h2 className="text-xl font-semibold text-blue-900 mb-4">
              Automated Scroll Depth Testing Area
            </h2>
            <p className="text-blue-800 mb-4">
              Scroll down to see scroll depth tracking in action. Events will be triggered at 25%, 50%, 75%, 90%, and 100%.
            </p>
            {/* Add extra content to make the page scrollable */}
            <div className="space-y-4">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="p-4 bg-white rounded border border-blue-200">
                  <h3 className="font-semibold text-gray-900">Scroll Test Section {i + 1}</h3>
                  <p className="text-gray-600">
                    This is placeholder content to enable scroll testing. Continue scrolling to trigger depth milestones.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Checklist */}
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
            <h2 className="text-xl font-semibold text-green-900 mb-4">
              ✅ Verification Checklist
            </h2>
            <ul className="space-y-2 text-green-800">
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>Search queries tracked with result count</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>State selection tracked when clicking state cards</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>County selection tracked when clicking county links</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>CTA button clicks tracked with location and destination</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>Form submissions tracked with success/failure status</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>Form field interactions tracked (focus, blur, change)</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>Scroll depth tracked at 25%, 50%, 75%, 90%, 100%</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>All events logged to console in development mode</span>
              </li>
              <li className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span>GA4 Realtime dashboard shows events</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
