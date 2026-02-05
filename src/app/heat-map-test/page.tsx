/**
 * Feature #88: Heat Mapping Test Page
 *
 * This page demonstrates and tests the Microsoft Clarity integration.
 * Use this page to verify that heat maps, session recordings, and
 * user behavior analytics are working correctly.
 *
 * Test Checklist:
 * 1. Clarity script initializes on page load
 * 2. Sensitive inputs are masked (email, phone)
 * 3. Custom events are tracked
 * 4. User identification works
 * 5. Custom tags are set
 */

'use client';

import { useState } from 'react';
import { useClarityEvent, useClarityTag, useClarityIdentify } from '@/components/analytics/ClarityTracker';
import { isClarityEnabled } from '@/lib/clarity';

export default function HeatMapTestPage() {
  const [eventCount, setEventCount] = useState(0);
  const [userId, setUserId] = useState('');
  const [tagKey, setTagKey] = useState('');
  const [tagValue, setTagValue] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    name: '',
    message: '',
  });

  const trackEvent = useClarityEvent();
  const identifyUser = useClarityIdentify();
  const setTag = useClarityTag();

  const handleTrackEvent = () => {
    trackEvent('test_button_click', `click_${eventCount + 1}`);
    setEventCount(prev => prev + 1);
  };

  const handleIdentifyUser = () => {
    if (userId) {
      identifyUser(userId);
      alert(`User identified: ${userId}`);
    }
  };

  const handleSetTag = () => {
    if (tagKey && tagValue) {
      setTag(tagKey, tagValue);
      alert(`Tag set: ${tagKey} = ${tagValue}`);
    }
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    trackEvent('form_field_change', field);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('test_form_submitted', 'heat-map-test-page');
    alert('Form submitted! Check Clarity dashboard for the event.');
    setFormData({ email: '', phone: '', name: '', message: '' });
  };

  const clarityStatus = isClarityEnabled();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Feature #88: Heat Mapping Test Page
          </h1>
          <p className="text-gray-600 mb-4">
            This page tests the Microsoft Clarity heat mapping and analytics integration.
          </p>

          {/* Clarity Status */}
          <div className={`p-4 rounded-lg ${clarityStatus ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-3 ${clarityStatus ? 'bg-green-500' : 'bg-yellow-500'}`} />
              <div>
                <p className="font-semibold text-gray-900">
                  Clarity Status: {clarityStatus ? 'ENABLED' : 'DISABLED'}
                </p>
                <p className="text-sm text-gray-600">
                  {clarityStatus
                    ? 'Clarity is tracking heat maps and session recordings'
                    : 'Clarity is disabled (not in production or missing Project ID)'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Test Sections */}
        <div className="space-y-8">
          {/* Event Tracking Test */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Event Tracking Test
            </h2>
            <p className="text-gray-600 mb-4">
              Click the button to track a custom event in Clarity. Check the browser console
              and Clarity dashboard to verify the event is logged.
            </p>
            <button
              onClick={handleTrackEvent}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Track Test Event (Clicked {eventCount} times)
            </button>
            <p className="mt-4 text-sm text-gray-500">
              Look for event: <code className="bg-gray-100 px-2 py-1 rounded">test_button_click</code>
            </p>
          </div>

          {/* User Identification Test */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. User Identification Test
            </h2>
            <p className="text-gray-600 mb-4">
              Enter a user ID to identify the current session. This helps track user journeys
              across sessions. Use hashed/anonymized IDs only - never pass PII.
            </p>
            <div className="flex gap-4">
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="Enter user ID (e.g., user_12345)"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleIdentifyUser}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Identify User
              </button>
            </div>
          </div>

          {/* Custom Tags Test */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Custom Tags Test
            </h2>
            <p className="text-gray-600 mb-4">
              Set custom tags to segment data in the Clarity dashboard. Useful for A/B testing,
              user segments, or page categories.
            </p>
            <div className="space-y-4">
              <input
                type="text"
                value={tagKey}
                onChange={(e) => setTagKey(e.target.value)}
                placeholder="Tag key (e.g., userType)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={tagValue}
                onChange={(e) => setTagValue(e.target.value)}
                placeholder="Tag value (e.g., premium)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSetTag}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Set Tag
              </button>
            </div>
          </div>

          {/* Privacy Masking Test */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Privacy Masking Test
            </h2>
            <p className="text-gray-600 mb-4">
              This form has sensitive inputs masked. The email and phone fields have
              <code className="bg-gray-100 px-2 py-1 rounded mx-1">data-clarity-mask="true"</code>
              attribute, so they will be obscured in session recordings.
            </p>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name (Not Masked)
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleFormChange('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Masked)
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleFormChange('email', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="john@example.com"
                  data-clarity-mask="true"
                />
                <p className="mt-1 text-xs text-gray-500">
                  🔒 This field is masked in Clarity recordings
                </p>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone (Masked)
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleFormChange('phone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="8134444241"
                  data-clarity-mask="true"
                />
                <p className="mt-1 text-xs text-gray-500">
                  🔒 This field is masked in Clarity recordings
                </p>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message (Not Masked)
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleFormChange('message', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Submit Test Form
              </button>
            </form>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              📋 How to Verify Heat Mapping
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Set <code className="bg-blue-100 px-2 py-1 rounded">NEXT_PUBLIC_CLARITY_PROJECT_ID</code> in .env.local</li>
              <li>Sign up at <a href="https://clarity.microsoft.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">clarity.microsoft.com</a> to get your Project ID</li>
              <li>Build the app in production mode: <code className="bg-blue-100 px-2 py-1 rounded">npm run build && npm start</code></li>
              <li>Visit this page and interact with the elements</li>
              <li>Check the Clarity dashboard for heat maps and session recordings</li>
              <li>Verify that sensitive inputs (email, phone) are blurred in recordings</li>
              <li>Check that custom events appear in the dashboard</li>
            </ol>
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Clarity only works in production mode. In development,
                you'll see console logs but no actual tracking will occur.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
