# Component Customization Guide

This guide explains how to customize the components in the Riverview Assets Recovery application, including colors, branding, and configuration.

## Table of Contents

1. [Color System](#color-system)
2. [Chat Widget](#chat-widget)
3. [Contact Forms](#contact-forms)
4. [Eligibility Form](#eligibility-form)
5. [Global Styling](#global-styling)

---

## Color System

The application uses a two-color brand palette:

### Primary Colors

```css
/* Navy - Primary color for backgrounds, headers, text */
--navy: #001A33;

/* Electric Yellow - Accent color for CTAs, highlights, focus states */
--electric-yellow: #F8FF00;
```

### Tailwind Configuration

Colors are configured in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#001A33',
          light: '#002244',
          dark: '#001122',
        },
        yellow: {
          DEFAULT: '#F8FF00',
          dim: '#E8EE00',
        },
      },
    },
  },
};
```

### Customizing Colors

To change the brand colors, update these values:

1. **In Tailwind config** (`tailwind.config.js`):
   ```javascript
   colors: {
     brand: '#YOUR_COLOR',  // Replace navy
     accent: '#YOUR_COLOR',  // Replace electric yellow
   }
   ```

2. **In component files** - Search and replace:
   - `#001A33` → Your primary color
   - `#F8FF00` → Your accent color

3. **In CSS variables** (if using):
   ```css
   :root {
     --brand-primary: #YOUR_COLOR;
     --brand-accent: #YOUR_COLOR;
   }
   ```

---

## Chat Widget

### Component Location

```
src/components/ChatWidget.tsx
```

### Props

```typescript
interface ChatWidgetProps {
  webhookUrl?: string;      // Default: '/api/chat'
  isEnabled?: boolean;       // Default: true
}
```

### Usage

```tsx
import ChatWidget from '@/components/ChatWidget';

<ChatWidget
  webhookUrl="/api/chat"
  isEnabled={true}
/>
```

### Customization Options

#### 1. Change Chat Window Size

Edit `src/components/ChatWidget.tsx`:

```tsx
// Desktop dimensions (line ~150)
<div className="fixed bottom-24 right-8 w-[380px] h-[600px]">
<!-- Change to: -->
<div className="fixed bottom-24 right-8 w-[500px] h-[700px]">
```

#### 2. Change Chat Button Color

```tsx
// Button background (line ~100)
<div className="bg-yellow-500 hover:bg-yellow-400">
<!-- Change to your color: -->
<div className="bg-brand-accent hover:bg-brand-accent/90">
```

#### 3. Change Typing Speed

```tsx
// Typing effect speed (line ~200)
const TYPING_SPEED = 25;  // milliseconds per character
// Change to faster/slower:
const TYPING_SPEED = 50;  // slower
const TYPING_SPEED = 10;  // faster
```

#### 4. Customize Chat Header

```tsx
// Header background (line ~155)
<div className="bg-navy text-white p-4">
<!-- Change colors: -->
<div className="bg-brand-primary text-white p-4">

// Change title (line ~156)
<h3 className="font-semibold">Chat with Us</h3>
<!-- Change to: -->
<h3 className="font-semibold">Your Custom Title</h3>
```

#### 5. Change Avatar Color

```tsx
// Avatar background (line ~180)
<div className="bg-navy text-yellow-500">
<!-- Change to: -->
<div className="bg-brand-primary text-brand-accent">
```

#### 6. Modify Session Persistence

The chat widget uses `localStorage` to save sessions:

```tsx
// Session storage key (line ~45)
const STORAGE_KEY = 'chat_session_id';
// Change to unique key:
const STORAGE_KEY = 'your_app_chat_session';
```

#### 7. Disable Chat Widget

```tsx
// In layout or page
<ChatWidget isEnabled={false} />

// Or globally via environment variable
NEXT_PUBLIC_ENABLE_N8N_CHAT=false
```

### Chat Widget Features

- ✅ Floating button (bottom-right corner)
- ✅ Expandable chat window (desktop: 380x600px, mobile: fullscreen)
- ✅ Typing animation effect (25ms per character)
- ✅ Session persistence (localStorage)
- ✅ Auto-scroll to latest message
- ✅ Loading indicator during API calls
- ✅ Minimize/close functionality
- ✅ Mobile responsive (fullscreen on small screens)
- ✅ Keyboard accessible (Tab, Enter, Escape keys)

---

## Contact Forms

The application includes multiple contact form components:

### 1. Native Contact Form

**Location:** `src/components/forms/native-contact-form.tsx`

**Usage:**
```tsx
import NativeContactForm from '@/components/forms/native-contact-form';

<NativeContactForm />
```

**Fields:**
- Name
- Email
- Phone
- Estimated Amount (optional)
- Message

**Customization:**

```tsx
// Change form title
const FORM_TITLE = "Get Your Free Consultation";

// Change submit button text
const SUBMIT_TEXT = "Submit Request";

// Change success message
const SUCCESS_MESSAGE = "Thank you! We'll contact you soon.";

// Change validation messages
const ERROR_MESSAGES = {
  name: "Please enter your name",
  email: "Please enter a valid email",
  // ...etc
};
```

### 2. Split-Panel Contact Form

**Location:** `src/components/forms/split-panel-contact-form.tsx`

**Usage:**
```tsx
import SplitPanelContactForm from '@/components/forms/split-panel-contact-form';

<SplitPanelContactForm />
```

**Features:**
- Two-column layout (desktop)
- Single column (mobile)
- Background image panel
- Navy accent panel

**Customization:**

```tsx
// Change panel colors (line ~200)
<div className="bg-navy">  // Left panel
<div className="bg-white">  // Right panel

// Change background image (line ~190)
<div style={{ backgroundImage: 'url(/images/your-image.jpg)' }}>

// Change form width (line ~180)
<div className="w-full max-w-md">
```

### 3. Employer Contact Form

**Fields:**
- Company Name
- Contact Name
- Email
- Phone (optional)
- Requirements

**Customization:**

Change the form type in API call:

```tsx
// In form submission handler (line ~150)
const payload = {
  company_name: data.companyName,
  contact_name: data.contactName,
  email: data.email,
  phone: data.phone,
  requirements: data.requirements
};
```

---

## Eligibility Form

**Location:** `src/components/forms/native-eligibility-form.tsx`

**Usage:**
```tsx
import NativeEligibilityForm from '@/components/forms/native-eligibility-form';

<NativeEligibilityForm />
```

**Features:**
- Multi-step wizard (Property Info → Contact Info)
- Progress indicator
- Field validation
- Step navigation

**Customization:**

```tsx
// Number of steps (line ~40)
const STEPS = [
  { title: 'Property Information', fields: [...] },
  { title: 'Contact Information', fields: [...] },
  // Add more steps here
];

// Change progress bar color (line ~120)
<div className="bg-yellow-500">
// Change to:
<div className="bg-brand-accent">

// Modify form fields (line ~50)
const propertyFields = [
  { name: 'state', label: 'State', type: 'select', options: [...] },
  { name: 'county', label: 'County', type: 'select', options: [...] },
  // Add/remove fields here
];
```

---

## Global Styling

### Tailwind CSS

The application uses Tailwind CSS for styling. Global styles are in:

**File:** `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Custom CSS variables */
  --brand-primary: #001A33;
  --brand-accent: #F8FF00;
}

body {
  @apply bg-white text-gray-900;
}
```

### Dark Mode

The application supports dark mode via CSS class:

```tsx
// Toggle dark mode
document.documentElement.classList.toggle('dark');
```

Dark mode styles use Tailwind's `dark:` prefix:

```tsx
<div className="bg-white dark:bg-navy dark:text-white">
```

### Custom Fonts

Fonts are configured in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        // Add your fonts here
      },
    },
  },
};
```

---

## Component Integration

### Adding Forms to Pages

**Contact Page:** `src/app/contact/page.tsx`

```tsx
import NativeContactForm from '@/components/forms/native-contact-form';

export default function ContactPage() {
  return (
    <main>
      <h1>Contact Us</h1>
      <NativeContactForm />
    </main>
  );
}
```

**Eligibility Page:** `src/app/eligibility-checker/page.tsx`

```tsx
import NativeEligibilityForm from '@/components/forms/native-eligibility-form';

export default function EligibilityPage() {
  return (
    <main>
      <h1>Check Your Eligibility</h1>
      <NativeEligibilityForm />
    </main>
  );
}
```

### Adding Chat Widget to Layout

**Root Layout:** `src/app/layout.tsx`

```tsx
import ChatWidget from '@/components/ChatWidget';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <ChatWidget isEnabled={true} />
      </body>
    </html>
  );
}
```

---

## Responsive Design

### Breakpoints

The application uses Tailwind's default breakpoints:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'sm': '640px',   // Mobile landscape
      'md': '768px',   // Tablet
      'lg': '1024px',  // Desktop
      'xl': '1280px',  // Large desktop
      '2xl': '1536px', // Extra large
    },
  },
};
```

### Mobile-First Approach

Styles are written mobile-first, with `md:` and `lg:` prefixes for larger screens:

```tsx
// Mobile: single column, Desktop: two columns
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
```

### Chat Widget Responsive Behavior

```tsx
// Mobile (< 768px): Fullscreen
// Desktop (>= 768px): Fixed size (380x600px)

className={`
  fixed bottom-24 right-8
  w-[380px] h-[600px]
  md:w-[380px] md:h-[600px]
  ${isMobile ? 'inset-0 w-full h-full' : ''}
`}
```

---

## Accessibility

### ARIA Labels

All interactive elements include ARIA labels:

```tsx
<button
  aria-label="Open chat"
  aria-expanded={isOpen}
>
  <MessageCircle aria-hidden="true" />
</button>
```

### Keyboard Navigation

Components support keyboard navigation:

- **Tab**: Navigate between elements
- **Enter**: Submit forms or open chat
- **Escape**: Close modals/chat
- **Space**: Toggle checkboxes

### Focus States

All interactive elements have visible focus states:

```tsx
<button className="focus:ring-2 focus:ring-yellow-500">
```

### Screen Reader Support

Use semantic HTML:

```tsx
<main>
  <h1>Contact Us</h1>
  <form aria-label="Contact form">
    <label htmlFor="name">Name</label>
    <input id="name" type="text" required />
  </form>
</main>
```

---

## Performance Optimization

### Code Splitting

Components are automatically code-split by Next.js:

```tsx
import dynamic from 'next/dynamic';

const ChatWidget = dynamic(() => import('@/components/ChatWidget'), {
  ssr: false,  // Client-side only
  loading: () => <div>Loading chat...</div>
});
```

### Image Optimization

Use Next.js Image component:

```tsx
import Image from 'next/image';

<Image
  src="/images/logo.png"
  alt="Logo"
  width={200}
  height={50}
  priority  // Above-the-fold images
/>
```

---

## Troubleshooting

### Chat Widget Not Appearing

**Check:**
1. Is `isEnabled` prop set to `true`?
2. Is `NEXT_PUBLIC_ENABLE_N8N_CHAT` environment variable set?
3. Check browser console for errors

### Form Not Submitting

**Check:**
1. Are all required fields filled?
2. Is the API endpoint correct?
3. Check network tab in DevTools for API errors
4. Verify database connection

### Styles Not Applying

**Check:**
1. Clear browser cache
2. Restart dev server (`npm run dev`)
3. Check Tailwind class names are correct
4. Verify CSS import in `layout.tsx`

---

## Best Practices

1. **Use Tailwind utility classes** instead of custom CSS
2. **Keep components small** and focused on single responsibility
3. **Use TypeScript** for type safety
4. **Test on mobile** and desktop viewports
5. **Check accessibility** with keyboard navigation
6. **Validate all inputs** before submission
7. **Handle errors gracefully** with user-friendly messages
8. **Optimize images** for web (WebP format, compression)
9. **Use semantic HTML** for SEO and accessibility
10. **Test forms** with valid and invalid input

---

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Radix UI Primitives](https://www.radix-ui.com/primitives)
- [Lucide Icons](https://lucide.dev/icons)
