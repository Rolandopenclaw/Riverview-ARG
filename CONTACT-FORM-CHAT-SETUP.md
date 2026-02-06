# 📋 Contact Form & Chat Widget Implementation Guide

## Overview

This guide covers the implementation of:
1. **Modern split-panel contact form** with Navy/Electric Yellow theme
2. **Floating chat widget** with n8n webhook integration
3. **Vercel Postgres (Neon)** database for storing form submissions
4. **Removal of GoHighLevel** dependency

---

## 🎯 Features to Implement (16 new features)

### Database Setup (2 features)
- ✅ Feature #95: Set up Vercel Postgres (Neon) database connection
- ✅ Feature #96: Create contact_submissions table schema

### API Endpoints (2 features)
- ✅ Feature #97: Create contact form API endpoint (POST /api/contact)
- ✅ Feature #98: Create admin API endpoint for viewing submissions (GET /api/admin/contact)

### Contact Form (4 features)
- ✅ Feature #99: Create split-panel contact form component with Navy/Electric Yellow theme
- ✅ Feature #100: Implement contact form client-side validation
- ✅ Feature #101: Implement contact form submission with loading and success states
- ✅ Feature #102: Replace all existing contact forms with new split-panel design

### Chat Widget (6 features)
- ✅ Feature #103: Create floating chat widget button with Electric Yellow design
- ✅ Feature #104: Create expandable chat window with message history
- ✅ Feature #105: Implement chat message bubbles with typing effect animation
- ✅ Feature #106: Create chat API route with n8n webhook integration
- ✅ Feature #107: Implement chat widget loading state with bounce animation
- ✅ Feature #108: Implement chat widget message sending and receiving flow

### Integration & Accessibility (2 features)
- ✅ Feature #109: Integrate chat widget into root layout
- ✅ Feature #110: Add accessibility features to contact form and chat widget

---

## 📦 Prerequisites

### 1. Install Dependencies

```bash
npm install @vercel/postgres
npm install lucide-react
```

### 2. Set Up Environment Variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

The environment variables are pre-filled with your Neon database credentials.

### 3. Neon Database Connection

Your Neon database is already configured. Connection details:
- **Host**: ep-damp-star-aiaqsx5b-pooler.c-4.us-east-1.aws.neon.tech
- **Database**: neondb
- **User**: neondb_owner
- **SSL Mode**: require

### 4. n8n Webhook Configuration

Your n8n webhook is ready:
- **URL**: https://n8n.lowcodedesigners.com/webhook/ed8b3506-0c9b-4097-9b6d-6c2aa61ebd6e/chat
- **Username**: riverview_chat_bot
- **Password**: testingcredentialsecurity2026

---

## 🎨 Design Theme

### Color Palette

```css
Navy (Primary): #001A33
Electric Yellow (Accent): #F8FF00
White: #ffffff
Gray Text: #1f2937
```

### Typography
- **Headings**: Bold, uppercase tracking
- **Body**: Regular weight
- **Buttons**: Uppercase, font-black, tracking-widest

### Border Radius
- **Container**: rounded-[3rem] (3rem)
- **Inputs**: rounded-2xl
- **Button**: rounded-2xl
- **Chat Button**: rounded-full

---

## 📁 File Structure

```
riverview-assets-recovery/
├── .env.local                        # Environment variables (create this)
├── .env.local.example                # Environment template (already created)
├── new-features-contact-chat.json    # Feature definitions (already created)
├── add-new-features.js               # Script to add features to DB (already created)
│
├── lib/
│   └── db.ts                         # Database connection (to be created)
│
├── components/
│   ├── contact-form-split.tsx        # Split-panel contact form (to be created)
│   └── chat-widget.tsx               # Chat widget component (to be created)
│
├── app/
│   ├── api/
│   │   ├── contact/
│   │   │   └── route.ts              # Contact form API (to be created)
│   │   ├── admin/
│   │   │   └── contact/
│   │   │       └── route.ts          # Admin API (to be created)
│   │   └── chat/
│   │       └── route.ts              # Chat API (to be created)
│   └── layout.tsx                    # Root layout (modify to add ChatWidget)
│
└── migrations/
    └── 001_create_contact_submissions.sql  # Database migration (to be created)
```

---

## 🚀 Quick Start

### Step 1: Add Features to Database

Run the script to add the new features to your features database:

```bash
node add-new-features.js
```

This will add 16 new features (IDs #95-#110) to the database.

### Step 2: Start Coding Agent

The coding agent will implement the features in priority order:

```bash
# The agent will work on features in this order:
1. Feature #95: Set up Vercel Postgres connection
2. Feature #96: Create contact_submissions table
3. Feature #97: Create contact form API
4. ...and so on through Feature #110
```

### Step 3: Verify Implementation

After implementation, test:

**Contact Form:**
- Visit any page with the contact form
- Fill out all fields
- Submit and verify data appears in Neon database
- Check validation errors work correctly
- Test success message displays

**Chat Widget:**
- Click floating yellow button (bottom-right)
- Send a message
- Verify typing effect animation
- Check response from n8n webhook
- Test on mobile (should be fullscreen)

---

## 🗄️ Database Schema

### contact_submissions Table

```sql
CREATE TABLE contact_submissions (
  id SERIAL PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  requirements TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX idx_contact_submissions_submitted_at ON contact_submissions(submitted_at);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);

-- Status enum type
CREATE TYPE submission_status AS ENUM ('pending', 'contacted', 'qualified', 'closed');
```

---

## 🔌 API Endpoints

### POST /api/contact

**Request:**
```json
{
  "companyName": "Acme Corp",
  "contactName": "John Doe",
  "email": "john@acmecorp.com",
  "phone": "555-1234",
  "requirements": "We need surplus fund recovery services"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "id": 1,
  "message": "Contact form submitted successfully"
}
```

**Error Response (400):**
```json
{
  "error": "Validation failed",
  "details": {
    "email": "Please enter a valid email address"
  }
}
```

### GET /api/admin/contact

**Query Parameters:**
- `status` - Filter by status (optional)
- `limit` - Max results (default: 50, max: 100)
- `offset` - Pagination offset (default: 0)

**Headers:**
```
Authorization: Bearer YOUR_ADMIN_API_KEY
```

**Response (200):**
```json
{
  "submissions": [
    {
      "id": 1,
      "company_name": "Acme Corp",
      "contact_name": "John Doe",
      "email": "john@acmecorp.com",
      "phone": "555-1234",
      "requirements": "We need surplus fund recovery services",
      "status": "pending",
      "submitted_at": "2026-02-05T14:30:00Z"
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0
}
```

### POST /api/chat

**Request:**
```json
{
  "message": "How can I recover surplus funds?",
  "sessionId": "session-1234567890-abc123"
}
```

**Response (200):**
```json
{
  "message": "I can help you with surplus fund recovery. Are you looking for services in a specific state?"
}
```

---

## 🎨 Component Props

### ContactFormSplit

```typescript
interface ContactFormProps {
  // Optional: Custom submission endpoint
  action?: string;
  // Optional: Custom success message
  successMessage?: string;
  // Optional: Additional CSS classes
  className?: string;
}
```

### ChatWidget

```typescript
interface ChatWidgetProps {
  // Optional: Custom webhook URL
  webhookUrl?: string;
  // Optional: Custom greeting message
  greeting?: string;
  // Optional: Custom bot name
  botName?: string;
  // Optional: Custom primary color
  primaryColor?: string;
  // Optional: Custom accent color
  accentColor?: string;
}
```

---

## ♿ Accessibility Features

- **WCAG AA compliant** color contrast
- **ARIA labels** on all inputs
- **Keyboard navigation** for chat widget
- **Screen reader announcements** for dynamic content
- **Focus management** for modal chat window
- **Error messages** linked to inputs via aria-describedby
- **Required fields** marked with visible asterisk

---

## 🔒 Security Considerations

1. **Rate Limiting**: Contact form API limited to 5 submissions/hour per IP
2. **Input Validation**: All inputs validated client and server-side
3. **SQL Injection**: Parameterized queries used throughout
4. **CORS**: Configured for specific origins only
5. **Admin Authentication**: API key required for admin endpoints
6. **SSL**: Database connection uses SSL mode
7. **Environment Variables**: Sensitive data in .env.local (not in git)

---

## 🧪 Testing Checklist

### Contact Form
- [ ] All required fields validate correctly
- [ ] Email validation works for valid/invalid formats
- [ ] Phone field accepts various formats
- [ ] Minimum 10 characters enforced on requirements
- [ ] Form submits successfully to API
- [ ] Data appears in Neon database
- [ ] Success message displays with checkmark
- [ ] Loading spinner shows during submission
- [ ] Form resets after successful submission
- [ ] Error messages display appropriately

### Chat Widget
- [ ] Floating button visible on all pages
- [ ] Click button opens chat window
- [ ] Chat window has proper styling (Navy header, white background)
- [ ] User messages display with Navy background
- [ ] Bot messages display with white background
- [ ] Typing effect animates character by character (25ms)
- [ ] Loading dots show while waiting for response
- [ ] Messages auto-scroll to bottom
- [ ] Enter key sends message
- [ ] Mobile view is fullscreen
- [ ] Session ID persists during conversation
- [ ] n8n webhook receives messages
- [ ] Bot responses display correctly

### Database
- [ ] Connection succeeds with environment variables
- [ ] contact_submissions table created
- [ ] Indexes created correctly
- [ ] Data persists after submission
- [ ] Queries return expected results
- [ ] Admin API returns submissions with filters

---

## 🐛 Troubleshooting

### Database Connection Issues

**Problem**: Cannot connect to Neon database

**Solutions**:
1. Verify .env.local exists and is in project root
2. Check DATABASE_URL is correctly formatted
3. Ensure SSL mode is enabled in connection string
4. Verify Neon database is active (not paused)
5. Check network connectivity

### Contact Form Not Submitting

**Problem**: Form submission fails

**Solutions**:
1. Check browser console for errors
2. Verify API endpoint exists at `/api/contact`
3. Ensure database connection is working
4. Check validation errors are displayed
5. Verify request payload format matches expected schema

### Chat Widget No Response

**Problem**: Chat doesn't respond to messages

**Solutions**:
1. Check n8n webhook URL is correct
2. Test n8n webhook independently with curl
3. Verify n8n workflow is active
4. Check browser console for API errors
5. Ensure session ID is being sent
6. Verify response format from n8n (JSONL or single JSON)

### Styling Issues

**Problem**: Colors don't match theme

**Solutions**:
1. Verify hex values: Navy #001A33, Yellow #F8FF00
2. Check CSS variables are defined in globals.css
3. Ensure no conflicting styles from other components
4. Verify Tailwind classes are correctly applied
5. Check dark mode compatibility

---

## 📞 Support

If you encounter issues:

1. **Check logs**: Browser console, server logs, n8n logs
2. **Verify environment**: .env.local correctly configured
3. **Test components**: Each component in isolation
4. **Check dependencies**: All npm packages installed
5. **Database**: Verify Neon database is active and accessible

---

## 🎉 Success Criteria

Implementation is complete when:

✅ Contact form displays with Navy/Electric Yellow theme
✅ Form validation works client-side
✅ Form submits to Neon database successfully
✅ Success message displays with checkmark animation
✅ All old GoHighLevel forms are removed
✅ Chat widget floats on bottom-right of all pages
✅ Chat opens/closes with smooth animations
✅ Typing effect animates bot responses
✅ n8n webhook receives and responds to messages
✅ Mobile responsive behavior works correctly
✅ All accessibility features pass WCAG AA
✅ Zero console errors
✅ Data persists in database

---

**Generated for Riverview Assets Recovery**
**Date**: February 5, 2026
**Features**: #95-#110 (16 new features)
