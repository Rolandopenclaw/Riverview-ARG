'use client';

/**
 * GA4 Test Page
 *
 * This page allows developers to test Google Analytics 4 event tracking.
 * It provides buttons and forms to trigger various GA4 events.
 *
 * Feature #85: Google Analytics 4 implementation
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  trackCTAClick,
  trackFormSubmission,
  trackFormFieldInteraction,
  trackStateSelection,
  trackCountySelection,
  trackSearch,
  trackFileDownload,
  trackPhoneClick,
  trackEmailClick,
  trackChatInteraction,
  trackFAQInteraction,
  trackError,
  isGA4Configured,
  debugGA4Event,
} from '@/lib/ga4';

export default function GA4TestPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const showStatus = (message: string) => {
    setStatusMessage(message);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const handleTrackCTAClick = () => {
    trackCTAClick('hero', 'Get Started', '/eligibility-checker');
    debugGA4Event('riverview_cta_click', {
      cta_location: 'hero',
      cta_text: 'Get Started',
      destination_url: '/eligibility-checker',
    });
    showStatus('✅ CTA click tracked! Check GA debugger.');
  };

  const handleTrackFormSubmit = () => {
    trackFormSubmission('contact', 'contact-form-1', true);
    debugGA4Event('riverview_form_submit', {
      form_type: 'contact',
      form_id: 'contact-form-1',
      success: true,
    });
    showStatus('✅ Form submission tracked! Check GA debugger.');
  };

  const handleTrackFormFieldInteraction = (field: string, action: 'focus' | 'blur' | 'change') => {
    trackFormFieldInteraction('contact', field, action);
    debugGA4Event('riverview_form_field_interaction', {
      form_type: 'contact',
      field_name: field,
      interaction_type: action,
    });
    showStatus(`✅ Form field "${field}" ${action} tracked!`);
  };

  const handleTrackStateSelection = () => {
    trackStateSelection('Florida', 'FL');
    debugGA4Event('riverview_state_select', {
      state_name: 'Florida',
      state_code: 'FL',
    });
    showStatus('✅ State selection tracked! Check GA debugger.');
  };

  const handleTrackCountySelection = () => {
    trackCountySelection('Miami-Dade County', 'FL');
    debugGA4Event('riverview_county_select', {
      county_name: 'Miami-Dade County',
      state_code: 'FL',
    });
    showStatus('✅ County selection tracked! Check GA debugger.');
  };

  const handleTrackSearch = () => {
    const query = searchQuery || 'test search';
    trackSearch(query, 5);
    debugGA4Event('search', {
      search_term: query,
      results_count: 5,
    });
    showStatus('✅ Search tracked! Check GA debugger.');
    setSearchQuery('');
  };

  const handleTrackFileDownload = () => {
    trackFileDownload('brochure.pdf', 'pdf', '/files/brochure.pdf');
    debugGA4Event('riverview_file_download', {
      file_name: 'brochure.pdf',
      file_type: 'pdf',
      link_url: '/files/brochure.pdf',
    });
    showStatus('✅ File download tracked! Check GA debugger.');
  };

  const handleTrackPhoneClick = () => {
    trackPhoneClick('(813) 444-4241', 'header');
    debugGA4Event('riverview_phone_click', {
      phone_number: '(813) 444-4241',
      click_location: 'header',
    });
    showStatus('✅ Phone click tracked! Check GA debugger.');
  };

  const handleTrackEmailClick = () => {
    trackEmailClick('contact@riverviewassetsrecoverygroup.com', 'footer');
    debugGA4Event('riverview_email_click', {
      email_address: 'contact@riverviewassetsrecoverygroup.com',
      click_location: 'footer',
    });
    showStatus('✅ Email click tracked! Check GA debugger.');
  };

  const handleTrackChatOpen = () => {
    trackChatInteraction('open');
    debugGA4Event('riverview_chat_interaction', {
      action: 'open',
      message_id: 'none',
    });
    showStatus('✅ Chat open tracked! Check GA debugger.');
  };

  const handleTrackChatMessage = () => {
    trackChatInteraction('send_message', 'msg-12345');
    debugGA4Event('riverview_chat_interaction', {
      action: 'send_message',
      message_id: 'msg-12345',
    });
    showStatus('✅ Chat message tracked! Check GA debugger.');
  };

  const handleTrackFAQInteraction = () => {
    trackFAQInteraction('faq-1', 'How much do you charge?', 'expand');
    debugGA4Event('riverview_faq_interaction', {
      question_id: 'faq-1',
      question_text: 'How much do you charge?',
      action: 'expand',
    });
    showStatus('✅ FAQ interaction tracked! Check GA debugger.');
  };

  const handleTrackError = () => {
    trackError('js_error', 'Test error message', 'test page');
    debugGA4Event('riverview_error', {
      error_type: 'js_error',
      error_message: 'Test error message',
      error_context: 'test page',
    });
    showStatus('✅ Error tracked! Check GA debugger.');
  };

  const ga4Configured = isGA4Configured();
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'Not configured';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            GA4 Test Page
          </h1>
          <p className="text-gray-600 mb-6">
            Use this page to test Google Analytics 4 event tracking.
          </p>

          {/* Configuration Status */}
          <div className={`p-4 rounded-lg mb-6 ${ga4Configured ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
            <h2 className="font-semibold mb-2">GA4 Configuration Status</h2>
            <p className="text-sm">
              <strong>Status:</strong> {ga4Configured ? '✅ Configured' : '⚠️ Not Configured'}
            </p>
            <p className="text-sm">
              <strong>Measurement ID:</strong> {measurementId}
            </p>
            {!ga4Configured && (
              <p className="text-sm text-yellow-800 mt-2">
                Set NEXT_PUBLIC_GA_MEASUREMENT_ID in your .env.local file to enable GA4 tracking.
              </p>
            )}
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg mb-6">
              {statusMessage}
            </div>
          )}

          {/* Test Buttons */}
          <div className="space-y-6">
            {/* CTA Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">CTA Button Tracking</h3>
              <Button onClick={handleTrackCTAClick} disabled={!ga4Configured}>
                Track CTA Click
              </Button>
            </div>

            {/* Form Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">Form Submission Tracking</h3>
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleTrackFormSubmit} disabled={!ga4Configured}>
                  Track Form Submit
                </Button>
                <Button onClick={() => handleTrackFormFieldInteraction('name', 'focus')} disabled={!ga4Configured}>
                  Track Name Focus
                </Button>
                <Button onClick={() => handleTrackFormFieldInteraction('email', 'blur')} disabled={!ga4Configured}>
                  Track Email Blur
                </Button>
                <Button onClick={() => handleTrackFormFieldInteraction('message', 'change')} disabled={!ga4Configured}>
                  Track Message Change
                </Button>
              </div>
            </div>

            {/* State & County Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">State & County Selection Tracking</h3>
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleTrackStateSelection} disabled={!ga4Configured}>
                  Track State Selection (FL)
                </Button>
                <Button onClick={handleTrackCountySelection} disabled={!ga4Configured}>
                  Track County Selection (Miami-Dade)
                </Button>
              </div>
            </div>

            {/* Search Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">Search Tracking</h3>
              <div className="flex flex-wrap gap-3 items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter search query"
                  className="px-3 py-2 border rounded-md"
                />
                <Button onClick={handleTrackSearch} disabled={!ga4Configured}>
                  Track Search
                </Button>
              </div>
            </div>

            {/* File & Contact Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">File & Contact Tracking</h3>
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleTrackFileDownload} disabled={!ga4Configured}>
                  Track File Download
                </Button>
                <Button onClick={handleTrackPhoneClick} disabled={!ga4Configured}>
                  Track Phone Click
                </Button>
                <Button onClick={handleTrackEmailClick} disabled={!ga4Configured}>
                  Track Email Click
                </Button>
              </div>
            </div>

            {/* Chat & FAQ Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">Chat & FAQ Tracking</h3>
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleTrackChatOpen} disabled={!ga4Configured}>
                  Track Chat Open
                </Button>
                <Button onClick={handleTrackChatMessage} disabled={!ga4Configured}>
                  Track Chat Message
                </Button>
                <Button onClick={handleTrackFAQInteraction} disabled={!ga4Configured}>
                  Track FAQ Expand
                </Button>
              </div>
            </div>

            {/* Error Tracking */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-semibold mb-3">Error Tracking</h3>
              <Button onClick={handleTrackError} disabled={!ga4Configured} variant="destructive">
                Track Test Error
              </Button>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2">How to Verify Events</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                <li>Install the GA Debugger extension for Chrome</li>
                <li>Open the GA Debugger and navigate to this page</li>
                <li>Click any test button above</li>
                <li>Check the GA Debugger for the event</li>
                <li>Also check the browser console for debug logs</li>
                <li>Verify events appear in Google Analytics real-time view</li>
              </ol>
              <p className="mt-3 text-sm text-gray-700">
                <strong>Note:</strong> All events are logged to the console in development mode.
                Check the browser console (F12) for detailed event information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
