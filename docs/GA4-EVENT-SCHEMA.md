# Google Analytics 4 Event Schema

**Feature #85: Google Analytics 4 Implementation**

This document describes all custom events tracked in Google Analytics 4 for the Riverview Assets Recovery website.

## Table of Contents

- [Standard Events](#standard-events)
- [Custom Events](#custom-events)
- [Event Parameters](#event-parameters)
- [Testing Guide](#testing-guide)
- [Implementation Details](#implementation-details)

---

## Standard Events

### page_view
Automatically tracked on all route changes.

**Parameters:**
- `page_location` (URL): The full URL of the current page
- `page_title` (string): The title of the current page

**Tracked by:** GA4Tracker component (automatic)

---

### search
Tracked when users search for states or counties.

**Parameters:**
- `search_term` (string): The search query entered by the user
- `results_count` (number): Number of results returned
- `page_url` (URL): The page where search was performed

**Function:** `trackSearch(searchQuery, resultCount)`

---

## Custom Events

### riverview_cta_click
Tracked when users click call-to-action buttons.

**Parameters:**
- `cta_location` (string): Location of CTA (e.g., "hero", "footer", "sidebar")
- `cta_text` (string): The text displayed on the button
- `destination_url` (string): Where the CTA links to
- `link_url` (URL): The page where the CTA was clicked

**Function:** `trackCTAClick(ctaLocation, ctaText, destinationUrl)`

**Use Cases:**
- "Get Started" buttons in hero section
- "Check Eligibility" buttons
- "Contact Us" buttons in footer

---

### riverview_form_submit
Tracked when users submit forms.

**Parameters:**
- `form_type` (string): Type of form (e.g., "contact", "eligibility", "county-inquiry")
- `form_id` (string): Unique identifier for the form
- `success` (boolean): Whether the submission was successful
- `page_url` (URL): The page where the form was submitted

**Function:** `trackFormSubmission(formType, formId, success)`

**Use Cases:**
- Contact form submissions
- Eligibility checker completions
- County inquiry forms

---

### riverview_form_field_interaction
Tracked when users interact with form fields.

**Parameters:**
- `form_type` (string): Type of form
- `field_name` (string): Name of the field (e.g., "name", "email", "phone")
- `interaction_type` (string): Type of interaction (focus, blur, change)
- `page_url` (URL): The page where the interaction occurred

**Function:** `trackFormFieldInteraction(formType, fieldName, interactionType)`

**Use Cases:**
- Understanding form abandonment
- Identifying which fields cause users to leave
- Optimizing form flow

---

### riverview_state_select
Tracked when users select a state from state cards.

**Parameters:**
- `state_name` (string): Full name of the state (e.g., "Florida")
- `state_code` (string): 2-letter state code (e.g., "FL")
- `page_url` (URL): The page where the selection was made

**Function:** `trackStateSelection(stateName, stateCode)`

**Use Cases:**
- Understanding which states are most popular
- Optimizing state presentation order

---

### riverview_county_select
Tracked when users select a county from county lists.

**Parameters:**
- `county_name` (string): Full name of the county (e.g., "Miami-Dade County")
- `state_code` (string): 2-letter state code
- `page_url` (URL): The page where the selection was made

**Function:** `trackCountySelection(countyName, stateCode)`

**Use Cases:**
- Understanding which counties generate most interest
- Identifying high-value geographic areas

---

### riverview_file_download
Tracked when users download files.

**Parameters:**
- `file_name` (string): Name of the downloaded file
- `file_type` (string): Type of file (e.g., "pdf", "doc", "jpg")
- `link_url` (URL): The URL of the file
- `page_url` (URL): The page where download was initiated

**Function:** `trackFileDownload(fileName, fileType, fileUrl)`

**Use Cases:**
- Tracking brochure downloads
- Monitoring document engagement

---

### riverview_phone_click
Tracked when users click phone number links.

**Parameters:**
- `phone_number` (string): The phone number clicked
- `click_location` (string): Where the phone number was clicked (e.g., "header", "footer")
- `page_url` (URL): The page where the click occurred

**Function:** `trackPhoneClick(phoneNumber, location)`

**Use Cases:**
- Measuring call-to-action effectiveness
- Understanding which pages drive phone calls

---

### riverview_email_click
Tracked when users click email links.

**Parameters:**
- `email_address` (string): The email address clicked
- `click_location` (string): Where the email was clicked
- `page_url` (URL): The page where the click occurred

**Function:** `trackEmailClick(emailAddress, location)`

**Use Cases:**
- Measuring email engagement
- Understanding contact preferences

---

### riverview_chat_interaction
Tracked when users interact with the chat widget.

**Parameters:**
- `action` (string): Type of interaction (open, close, send_message)
- `message_id` (string): Unique identifier for the message (if applicable)
- `page_url` (URL): The page where the interaction occurred

**Function:** `trackChatInteraction(action, messageId?)`

**Use Cases:**
- Measuring chat engagement
- Understanding when users reach out for help

---

### riverview_faq_interaction
Tracked when users interact with FAQ accordions.

**Parameters:**
- `question_id` (string): Unique identifier for the FAQ item
- `question_text` (string): The question text (truncated to 100 chars)
- `action` (string): Type of interaction (expand, collapse)
- `page_url` (URL): The page where the interaction occurred

**Function:** `trackFAQInteraction(questionId, questionText, action)`

**Use Cases:**
- Understanding which questions are most viewed
- Identifying information gaps

---

### video_progress
Tracked when users interact with videos (future feature).

**Parameters:**
- `video_title` (string): Title of the video
- `action` (string): Type of interaction (play, pause, complete)
- `progress_percent` (number): Percentage of video watched
- `page_url` (URL): The page where the video was viewed

**Function:** `trackVideoInteraction(videoTitle, action, progress?)`

**Use Cases:**
- Measuring video engagement
- Identifying drop-off points

---

### riverview_error
Tracked when errors occur on the website.

**Parameters:**
- `error_type` (string): Type of error (js_error, api_error, form_error)
- `error_message` (string): The error message (truncated to 500 chars)
- `error_context` (string): Additional context about the error
- `page_url` (URL): The page where the error occurred

**Function:** `trackError(errorType, errorMessage, errorContext?)`

**Use Cases:**
- Monitoring website health
- Identifying and fixing bugs
- Improving user experience

---

## Event Parameters Reference

### Common Parameters

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| page_url | URL | The page where the event occurred | `/contact` |
| page_location | URL | Full URL including query params | `https://example.com/contact?ref=home` |
| page_title | string | The title of the page | "Contact Us" |
| link_url | URL | URL of a link clicked | `/eligibility-checker` |

### Custom Parameter Naming

All custom events follow this naming convention:
- Prefix: `riverview_` (to avoid conflicts)
- Snake_case format
- Descriptive and concise

---

## Testing Guide

### Using the GA Debugger

1. Install the [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna) Chrome extension
2. Enable the debugger
3. Navigate to `/test-ga4` page
4. Click test buttons to trigger events
5. Check the debugger console for event details

### Using Browser Console

All events are logged to the console in development mode. Look for:
```
[GA4 Debug] Event: riverview_cta_click { ... }
```

### Using Real-Time Reports

1. Open Google Analytics
2. Go to Reports → Realtime
3. Trigger events on your website
4. Events should appear within seconds

### Test Page

Visit `/test-ga4` for a comprehensive testing interface with buttons to trigger all event types.

---

## Implementation Details

### Configuration

Set the GA4 Measurement ID in your environment variables:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Privacy

All GA4 tracking includes:
- `anonymize_ip: true` - IP addresses are anonymized
- `allow_google_signals: true` - Enables enhanced measurement features

### Pageview Tracking

Pageviews are automatically tracked using the `GA4Tracker` component in the root layout. This component listens for route changes and sends pageview events to GA4.

### Event Tracking Functions

All tracking functions are in `/src/lib/ga4.ts`:

```typescript
import { trackCTAClick, trackFormSubmit, trackStateSelection } from '@/lib/ga4';

// Track a CTA click
trackCTAClick('hero', 'Get Started', '/eligibility-checker');

// Track a form submission
trackFormSubmit('contact', 'contact-form', true);

// Track a state selection
trackStateSelection('Florida', 'FL');
```

### TypeScript Support

All functions are fully typed with TypeScript. Event parameters are enforced at compile time.

---

## Best Practices

1. **Don't track PII**: Never include personally identifiable information in event parameters
2. **Use meaningful names**: Event and parameter names should be descriptive
3. **Keep parameters simple**: Avoid complex nested objects
4. **Test thoroughly**: Use the test page to verify all events fire correctly
5. **Monitor data quality**: Regularly check GA4 for data anomalies

---

## Future Enhancements

- [ ] Add e-commerce tracking (if products are added)
- [ ] Add scroll depth tracking
- [ ] Add outbound link tracking
- [ ] Add social media share tracking
- [ ] Set up custom conversions in GA4
- [ ] Create GA4 dashboards for key metrics

---

## Support

For questions or issues with GA4 tracking:

1. Check the browser console for error messages
2. Verify NEXT_PUBLIC_GA_MEASUREMENT_ID is set correctly
3. Ensure the GA Debugger shows events being sent
4. Check Google Analytics real-time reports

---

**Last Updated:** February 5, 2026
**Feature:** #85 - Google Analytics 4 Implementation
