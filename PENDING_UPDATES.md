# Pending Updates & Feature Requests
## Riverview Assets Recovery Website

**Date:** February 8, 2026
**Status:** Ready for Coding Agent Review

---

## ✅ Completed Updates (DO NOT MODIFY)

The following updates have already been implemented and should NOT be modified:

1. **Chatbot Positioning Fixed** - Moved back-to-top button to `bottom-28` to avoid overlap
2. **Chatbot Webhook Updated** - Changed to N8N webhook
3. **Chatbot Icon Changed** - Changed from 'N' to 'R' for Riverview
4. **Navigation Updated** - Removed "Counties" from main navigation
5. **Footer Updated** - Changed to "States We Serve" with nationwide messaging
6. **States Route Fixed** - `/states` redirects to home page
7. **State Pages Updated**:
   - Removed "Looking for a Different State?" section
   - Changed "Top" to "Some [State] Counties We Serve"
   - County cards now link to actual county pages
   - Added "Browse All Counties" button
   - Fixed phone icon (changed from MapPin to Phone)
   - "Back to all states" now links to `/#select-state` for smooth scroll
8. **Homepage Simplified**:
   - Removed filter panel (kept only search bar)
   - Removed Activity Feed
   - Removed Media Logos
   - Removed Trust Bar
   - Removed "Don't See Your State?" CTA
   - Updated text to reflect "nationwide" coverage

---

## 🔄 PENDING UPDATES FOR CODING AGENT

### Priority 0: CRITICAL - Chatbot Not Working

**Status:** BROKEN - Needs immediate fix before any other work

**Problem:** Chatbot is not communicating with N8N webhook
- Webhook URL: `https://n8n.lowcodedesigners.com/webhook/e7144e3f-79ad-4b18-93d4-7d5a8d49ba28/chat`
- Error message: "I apologize, but I encountered an error. Please try again."
- Typing effect stopped working
- N8N workflow is working fine on their end

**Tasks:**
1. Test the webhook connection directly
2. Check if CORS issues are blocking requests
3. Verify request format matches what N8N expects
4. Check browser console for error messages
5. Test the API route `/api/chat` independently
6. Verify environment variables are set correctly
7. Check if authentication is required (username/password)
8. Ensure response parsing is correct

**Files to Check:**
- `/src/components/ChatWidget.tsx` - Client-side chat widget
- `/src/app/api/chat/route.ts` - API route that forwards to N8N
- `.env.local` - Environment variables for N8N credentials

**Testing Approach:**
```bash
# Test the webhook directly with curl
curl -X POST https://n8n.lowcodedesigners.com/webhook/e7144e3f-79ad-4b18-93d4-7d5a8d49ba28/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"test","session_id":"test123","timestamp":"2024-01-01"}'

# Check if it returns a response
```

**Debug Steps:**
1. Add console.log statements in ChatWidget.tsx to see what's being sent
2. Add error logging in /api/chat/route.ts to see what error occurs
3. Check browser Network tab to see if request is being sent
4. Verify the response format from N8N matches what the code expects
5. Test typing effect separately from webhook communication

**Expected Behavior:**
- User types message → Sends to `/api/chat` → Forwards to N8N → Gets response → Displays in chat
- Typing indicator should show while waiting for response
- Response should appear without errors

---

### Priority 1: Critical UI/UX Issues

#### 1. Fix Hero Section Contrast Issues on State Pages
**Location:** `/src/app/states/[slug]/page.tsx`

**Problem:** Hero sections on some state pages have poor contrast (white text on light backgrounds)

**Examples:**
- Texas state page (`/states/texas`)
- Other states with light gradient colors

**Solution:**
- Add overlay/dark gradient on hero images
- Ensure text meets WCAG AA standards (4.5:1 contrast ratio)
- Test all state hero sections for readability

**Implementation:**
```tsx
<section className={`relative bg-gradient-to-br ${state.color} py-16 sm:py-24`}>
  {/* Add dark overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
    {/* Content stays the same */}
  </div>
</section>
```

---

#### 2. Redesign County Page Layout - Reduce Sidebar Width
**Location:** `/src/components/county/CountyPageWithSidebar.tsx` or similar

**Problem:** Right sidebar takes up too much space, cramping the main content

**Requirements:**
- Reduce sidebar width by at least 30%
- Make sidebar responsive (hide on mobile, show on desktop)
- Ensure main content has more breathing room
- Consider making sidebar collapsible

**Current layout估算:**
```
Main Content: 70%  → Should be: 85%
Sidebar:       30%  → Should be: 15%
```

**Implementation approach:**
1. Update Tailwind classes in county page layout component
2. Use `lg:w-1/4` or `lg:w-80` for sidebar (reduced from current width)
3. Use `lg:w-3/4` or `lg:flex-1` for main content
4. Add mobile-first approach: sidebar hidden or stacked on small screens
5. Consider adding a "Table of Contents" style sidebar that's more compact

---

#### 3. Implement Accordion Effect on County FAQ Sections
**Location:** County page FAQ components

**Problem:** FAQ sections are static, take up too much vertical space

**Requirements:**
- Use Radix UI Accordion component (already installed)
- Make each FAQ item collapsible
- Allow only one FAQ open at a time (or multiple, based on UX preference)
- Smooth open/close animations
- Accessible keyboard navigation

**Implementation:**
```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question 1?</AccordionTrigger>
    <AccordionContent>
      Answer to question 1...
    </AccordionContent>
  </AccordionItem>
  {/* More FAQ items */}
</Accordion>
```

---

### Priority 2: Data Structure Updates

#### 4. Create County/Parish Pages for All States

**Current Status:** Only Florida counties have individual pages

**Requirement:** Create county/parish subpages for all states

**URL Structure:**
- Florida: `/counties/miami-dade`, `/counties/broward`, etc.
- Texas: `/counties/harris`, `/counties/dallas`, etc.
- Georgia: `/counties/fulton`, `/counties/gwinnett`, etc.
- Louisiana: `/counties/east-baton-rouge`, `/counties/jefferson` (parishes)
- And so on for all states...

**Database/Content Needed:**
For each state, need:
- List of counties/parishes
- Courthouse information
- State-specific surplus recovery laws
- Deadlines
- Contact information for county offices
- Historical recovery data for that county

**Implementation Approach:**
1. Research and compile county data for each state
2. Create data structure similar to `/src/lib/states-data.ts` for counties
3. Generate static pages using Next.js `generateStaticParams`
4. Use existing county page template as base
5. Customize with state-specific information

**Research Tasks:**
- [ ] Compile list of counties for each state (50 states)
- [ ] Research each state's surplus recovery laws
- [ ] Find courthouse addresses/contacts for each county
- [ ] Gather historical recovery data by county (last 5 years)
- [ ] Create county data files for each state

**Example Data Structure:**
```typescript
// src/lib/counties-data.ts
export const countiesData = {
  florida: [
    {
      slug: 'miami-dade',
      name: 'Miami-Dade County',
      courthouse: 'Miami-Dade County Courthouse',
      address: '73 W. Flagler St., Miami, FL 33130',
      phone: '(305) 275-1000',
      deadlines: ' filing deadline specific to county',
      historicalRecoveries: [
        { year: 2024, amount: 125000, cases: 45 },
        { year: 2023, amount: 98000, cases: 38 },
        // ... more years
      ]
    },
    // ... more counties
  ],
  texas: [
    // ... Texas counties
  ],
  // ... other states
}
```

---

### Priority 3: Homepage Enhancements

#### 5. Replace Activity Feed with Historical Recovery Data

**Current Status:** Activity Feed shows "live" data (removed per your request)

**New Requirement:** Show historical recovery data from last 5 years, nationwide

**Data to Display:**
- Recovery amounts (what people received)
- Filing amounts (what people are about to receive)
- Nationwide coverage
- Last 5 years of data (2021-2025)
- NOT real-time/fake data

**Implementation:**
1. Create database table or JSON file with historical recovery data
2. Sample data structure:
```typescript
const historicalRecoveries = [
  {
    id: 1,
    state: 'Florida',
    county: 'Miami-Dade',
    amount: 15420,
    type: 'received', // or 'filing'
    date: '2024-03-15',
    anonymous: true // for privacy
  },
  {
    state: 'Texas',
    county: 'Harris',
    amount: 8750,
    type: 'received',
    date: '2024-03-14',
    anonymous: true
  },
  // ... 50-100 more entries
]
```

3. Create component to display this data
4. Rotate through data randomly or show recent entries
5. Format: "$15,420 recovered in Miami-Dade County, FL"
6. Keep it realistic and based on actual data patterns

**Location:** New component to replace ActivityFeed
**File:** `/src/components/sections/historical-recoveries.tsx`

---

#### 6. Add "Don't See Your State?" to Announcement Banner

**Current Status:** The "Don't See Your State?" CTA was removed from homepage

**New Requirement:** Integrate this message into the scrolling announcement banner

**Location:** `/src/components/sections/announcement-banner.tsx`

**Implementation:**
- Add rotation to announcement banner messages
- Message 1: Current announcement
- Message 2: "Serving all 50 states! Don't see your state? Contact us today!"
- Message 3: (optional) Any other important message

**Example:**
```typescript
const announcements = [
  "Free eligibility check takes just 2 minutes - Find out if you're owed money!",
  "Now serving all 50 states nationwide! Don't see your state? Contact us today!",
  "No upfront fees - We only get paid when you get paid!",
]
```

---

### Priority 4: Content & Branding

#### 7. Update Employer Form References

**Current Status:** Employer/recruiting forms exist (incorrectly)

**Requirement:** Ensure all forms and messaging focus ONLY on assets recovery

**Tasks:**
- [ ] Review all contact forms
- [ ] Remove any employer/hiring references
- [ ] Ensure all CTAs point to assets recovery services
- [ ] Update form fields if needed (remove "company" if not relevant)
- [ ] Update any database schemas that reference employer submissions

**Files to Check:**
- `/src/components/forms/split-panel-contact-form.tsx`
- `/src/components/forms/native-contact-form.tsx`
- `/src/app/api/employer/contact/route.ts` (may need removal)
- `/src/lib/db.ts`

---

## 📋 IMPLEMENTATION ORDER FOR CODING AGENT

**CRITICAL: Start with Priority 0 (Chatbot Fix) - This is broken and needs immediate attention.**

1. **Phase 0: Chatbot Debug & Fix** (CRITICAL - Do this first)
   - Test webhook connection
   - Debug API route
   - Fix authentication issues if any
   - Verify response parsing
   - Test typing effect
   - Ensure end-to-end communication works

2. **Phase 1: Critical UI Fixes** (Quick wins)
   - Fix hero contrast issues
   - Redesign county page sidebar
   - Implement FAQ accordions

2. **Phase 2: Data & Content**
   - Replace activity feed with historical recoveries
   - Add state CTA to announcement banner
   - Clean up employer form references

3. **Phase 3: Major Data Expansion**
   - Research and compile county data for all states
   - Create county pages for all states
   - This is the largest undertaking - may require multiple sessions

---

## 🔧 TECHNICAL NOTES

### Dependencies Already Installed
```json
{
  "@radix-ui/react-accordion": "^1.2.12",
  "@radix-ui/react-dialog": "^1.1.15",
  "@radix-ui/react-select": "^2.2.6",
  "@radix-ui/react-checkbox": "^1.3.3",
  "framer-motion": "^12.32.0",
  "next": "14.2.31",
  "react": "^18",
  "typescript": "^5"
}
```

### Database Schema
Current tables:
- `contact_submissions` - May need to remove employer-specific fields
- `chat_sessions` - Chat widget sessions
- `chat_messages` - Chat message history

Potential new tables:
- `historical_recoveries` - For the historical recovery data feature
- `counties` - County information for all states

### Key Files Reference
```
/src
  /app
    /states/[slug]/page.tsx - State pages (hero contrast fix needed)
    /counties/[slug]/page.tsx - County pages (sidebar fix needed)
    /page.tsx - Homepage (already updated)
  /components
    /sections/
      announcement-banner.tsx - Add state CTA rotation
      hero-with-geo-detection.tsx - May need contrast fixes
    /county/
      CountyPageWithSidebar.tsx - Reduce sidebar width
    /ui/
      accordion.tsx - Already exists, use for FAQ
  /lib
    states-data.ts - State information
    // TODO: Create counties-data.ts for all states
```

---

## ⚠️ IMPORTANT NOTES FOR CODING AGENT

1. **DO NOT modify** any of the completed updates listed above
2. Test all changes across mobile, tablet, and desktop
3. Ensure accessibility (WCAG AA compliance) for all UI changes
4. Maintain the existing brand colors:
   - Navy: #001A33
   - Electric Yellow: #F8FF00
5. Keep database operations efficient and indexed
6. Use existing component libraries (Radix UI) before creating new components
7. Maintain the "Florida-based, nationwide coverage" messaging throughout

---

## 📊 FEATURE COUNT ESTIMATE

Based on the pending work:

- **Phase 0 (Chatbot Fix):** ~5-10 features (testing, debugging, fixes)
  - Webhook testing: 2 features
  - API route debugging: 2-3 features
  - Error handling improvements: 2-3 features
  - Typing effect fixes: 1-2 features

- **Phase 1 (UI Fixes):** ~15 features
  - Hero contrast fix: 5 features (overlay, text shadows, testing per state)
  - Sidebar redesign: 5 features (layout, responsive, mobile handling)
  - FAQ accordions: 5 features (component, animations, accessibility)

- **Phase 2 (Content):** ~10 features
  - Historical recoveries: 5 features (database, component, display logic)
  - Announcement banner: 3 features (rotation, timing, messaging)
  - Form cleanup: 2 features (remove employer refs, update schema)

- **Phase 3 (Data Expansion):** ~200+ features
  - This is MASSIVE - 50 states × multiple counties each
  - Estimated 200-500 individual features depending on state count
  - RECOMMENDATION: Break this into multiple coding sessions
  - Suggest doing 10-15 states at a time

**Total Estimated: ~225-525 features** (depending on scope of Phase 3)

---

## 🚀 NEXT STEPS

1. **Immediate:** Coding agent should tackle Phase 1 first (quick wins)
2. **Short-term:** Phase 2 content updates
3. **Long-term:** Plan Phase 3 carefully - this is a multi-month project
4. **Recommendation:** Create a separate spec file for Phase 3 with detailed state-by-state breakdown

---

**End of Specification**
