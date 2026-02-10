# ⚠️ DEPRECATED - Chatbot Implementation Manual

**Status:** OBSOLETE - February 2026

## Deprecation Notice

This document describes the **OLD chat widget implementation** that has been removed and replaced.

### What Changed?

The old architecture described in this manual has been **completely removed**:

**Old Architecture (Removed):**
- Custom ChatWidget.tsx component
- /api/chat server-side proxy endpoint
- PostgreSQL database tables (chat_sessions, chat_messages)
- Complex typing effect implementation
- Session management via database

**New Architecture (Current):**
- RiverviewChatWidget.tsx component
- Direct N8N Chat CDN integration
- No database storage (N8N manages sessions)
- Simpler, more reliable implementation
- Browser-to-N8N direct connection

### Why Was It Changed?

The new architecture is:
1. **Simpler** - Fewer moving parts and less code to maintain
2. **More reliable** - No server-side failures possible
3. **Faster** - No proxy overhead, direct browser-to-N8N connection
4. **Easier to maintain** - N8N CDN library handles all complexity

### When Was It Removed?

- **February 9, 2026** - Chat tables dropped from database
- **February 9, 2026** - Old ChatWidget component removed
- **February 9, 2026** - /api/chat endpoint removed
- Features #56-#61 - Complete chat system cleanup

### Current Documentation

For the current chat widget implementation, see:
- Component: `src/components/chat/RiverviewChatWidget.tsx`
- Integration: Direct N8N Chat CDN (https://cdn.jsdelivr.net/npm/@n8n/chat)
- Configuration: Environment variables in `.env.local`

---

# [OBSOLETE CONTENT BELOW - FOR HISTORICAL REFERENCE ONLY]

# Chatbot Widget with Typing Effect - Complete Implementation Manual

**Version:** 1.0
**Last Updated:** 2025-02-09
**Framework:** Next.js 14.2.31 + React 18 + TypeScript 5
**Database:** PostgreSQL (via @vercel/postgres)

---

## Table of Contents

1. [Overview](#overview)
2. [Feature Summary](#feature-summary)
3. [Prerequisites](#prerequisites)
4. [Installation](#installation)
5. [Database Setup](#database-setup)
6. [Backend API Implementation](#backend-api-implementation)
7. [Frontend Chat Widget](#frontend-chat-widget)
8. [Styling & Design System](#styling--design-system)
9. [Typing Effect Implementation](#typing-effect-implementation)
10. [N8N Webhook Integration](#n8n-webhook-integration)
11. [Environment Configuration](#environment-configuration)
12. [Testing Checklist](#testing-checklist)
13. [Troubleshooting Guide](#troubleshooting-guide)
14. [Customization Options](#customization-options)

---

## Overview

This manual provides a complete, one-shot reproduction guide for implementing a professional chatbot widget with a realistic typing effect avatar. The implementation includes:

- **Floating Chat Widget:** Expandable chat window (380x600px desktop, fullscreen mobile)
- **Typing Animation:** 25ms per character with smooth text rendering
- **Session Management:** Persistent session tracking via localStorage
- **N8N Integration:** AI-powered responses via webhook
- **PostgreSQL Storage:** Complete chat history preservation
- **Responsive Design:** Mobile-optimized with fullscreen behavior
- **Error Handling:** Comprehensive error states and user feedback
- **Accessibility:** ARIA labels and keyboard navigation support

---

## Feature Summary

### Core Features

| Feature | Description | Implementation |
|---------|-------------|----------------|
| **Floating Button** | Yellow circular button with navy icon | Fixed position, bottom-right |
| **Expandable Window** | Chat window with header, messages, input | Smooth transitions, minimize/close |
| **Typing Effect** | Character-by-character text animation | 25ms per character, recursive setTimeout |
| **Bot Avatar** | Navy circle with yellow "R" | Header (40px) + messages (24px) |
| **Session Tracking** | Persistent session IDs | localStorage + PostgreSQL |
| **Message Storage** | All messages saved to database | chat_sessions + chat_messages tables |
| **Loading Indicator** | Bouncing dots animation | 3 dots with staggered delays |
| **Error Handling** | Graceful error messages | User-friendly fallback text |
| **Mobile Responsive** | Fullscreen on small screens | Media query at 640px breakpoint |
| **Keyboard Support** | Enter to send, Shift+Enter for new line | Input keypress handler |

---

## Prerequisites

### Required Software

- **Node.js:** v18.x or higher
- **PostgreSQL:** v12.x or higher (Neon/Vercel Postgres recommended)
- **Package Manager:** npm, yarn, or pnpm

### Required Services

- **N8N Webhook:** AI chatbot backend (or alternative)
- **PostgreSQL Database:** For session and message storage

### Dependencies

```json
{
  "dependencies": {
    "next": "14.2.31",
    "react": "^18",
    "react-dom": "^18",
    "@vercel/postgres": "^0.10.0",
    "lucide-react": "^0.539.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "typescript": "^5"
  }
}
```

---

**END OF OBSOLETE DOCUMENTATION**

This document is preserved for historical reference only. Do not use this manual for current implementations.
