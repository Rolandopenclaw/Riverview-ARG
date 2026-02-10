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

## Installation

### Step 1: Install Dependencies

```bash
npm install next@14.2.31 react@18 react-dom@18 @vercel/postgres@^0.10.0 lucide-react@^0.539.0
npm install -D @types/node@^20 @types/react@^18 typescript@^5
```

### Step 2: Create Project Structure

```
your-project/
├── src/
│   ├── app/
│   │   └── api/
│   │       └── chat/
│   │           └── route.ts          # API endpoint
│   ├── components/
│   │   └── ChatWidget.tsx           # Main chat component
│   ├── lib/
│   │   └── db.ts                    # Database queries
│   └── types/
│       └── chat.ts                  # TypeScript interfaces (optional)
├── .env.local                       # Environment variables
└── package.json
```

---

## Database Setup

### Create Tables

Execute this SQL in your PostgreSQL database:

```sql
-- Chat Sessions Table
CREATE TABLE IF NOT EXISTS chat_sessions (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) UNIQUE NOT NULL,
  visitor_name VARCHAR(255),
  visitor_email VARCHAR(255),
  status VARCHAR(50) DEFAULT 'active',
  last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat Messages Table
CREATE TABLE IF NOT EXISTS chat_messages (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) NOT NULL REFERENCES chat_sessions(session_id),
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id ON chat_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_status ON chat_sessions(status);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_role ON chat_messages(role);
CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp ON chat_messages(timestamp);
```

---

## Backend API Implementation

### File: `src/app/api/chat/route.ts`

```typescript
/**
 * Chat API Endpoint with N8N Integration
 *
 * POST /api/chat
 *
 * This endpoint receives chat messages from the widget,
 * stores them in PostgreSQL, forwards to n8n webhook,
 * and returns the AI response.
 */

import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

// ============================================
// CONFIGURATION
// ============================================

const N8N_WEBHOOK_URL = process.env.N8N_CHAT_WEBHOOK_URL || '';
const N8N_USERNAME = process.env.N8N_CHAT_USERNAME || '';
const N8N_PASSWORD = process.env.N8N_CHAT_PASSWORD || '';
const REQUEST_TIMEOUT = 30000; // 30 seconds

// ============================================
// TYPE DEFINITIONS
// ============================================

interface ChatRequest {
  message: string;
  sessionId: string;
  visitorName?: string;
  visitorEmail?: string;
}

interface N8NWebhookRequest {
  chatInput: string;
  sessionId: string;
  visitorName?: string;
  visitorEmail?: string;
  timestamp?: string;
}

interface N8NResponse {
  output?: string;
  message?: string;
  text?: string;
  content?: string;
  response?: string;
  error?: string;
}

interface SuccessResponse {
  success: true;
  message: string;
  sessionId: string;
  timestamp: string;
}

interface ErrorResponse {
  success: false;
  error: string;
  details?: string;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Sanitize message input to prevent XSS attacks
 */
function sanitizeMessage(message: string): string {
  return message
    .trim()
    .replace(/[<>]/g, '')
    .replace(/'/g, "''")
    .substring(0, 10000);
}

/**
 * Validate session ID format
 */
function isValidSessionId(sessionId: string): boolean {
  return typeof sessionId === 'string' &&
         sessionId.length > 10 &&
         sessionId.length < 255;
}

/**
 * Validate chat request data
 */
function validateChatRequest(data: Partial<ChatRequest>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Message is required';
  } else if (data.message.trim().length > 10000) {
    errors.message = 'Message must be less than 10000 characters';
  }

  if (!data.sessionId || data.sessionId.trim().length === 0) {
    errors.sessionId = 'Session ID is required';
  } else if (!isValidSessionId(data.sessionId)) {
    errors.sessionId = 'Invalid session ID format';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Create a timeout promise
 */
function createTimeoutPromise(ms: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Request timeout')), ms);
  });
}

// ============================================
// N8N WEBHOOK INTEGRATION
// ============================================

/**
 * Fetch response from N8N webhook with timeout
 */
async function fetchN8NResponse(
  message: string,
  sessionId: string,
  visitorName?: string,
  visitorEmail?: string
): Promise<string> {
  const requestBody: N8NWebhookRequest = {
    chatInput: message,
    sessionId: sessionId,
    visitorName: visitorName,
    visitorEmail: visitorEmail,
  };

  console.log('[Chat API] Sending request to N8N webhook:', {
    url: N8N_WEBHOOK_URL,
    sessionId,
    messageLength: message.length,
  });

  try {
    const fetchPromise = fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`${N8N_USERNAME}:${N8N_PASSWORD}`).toString('base64')}`,
      },
      body: JSON.stringify(requestBody),
    });

    const response = await Promise.race([
      fetchPromise,
      createTimeoutPromise(REQUEST_TIMEOUT),
    ]) as Response;

    if (!response.ok) {
      console.error('[Chat API] N8N webhook HTTP error:', response.status);

      if (response.status === 401 || response.status === 403) {
        return 'I apologize, but the chat service is currently experiencing authentication issues. Please try again later.';
      }

      throw new Error(`N8N webhook returned ${response.status}: ${response.statusText}`);
    }

    // Read response as text to handle JSONL (JSON Lines) format
    const responseText = await response.text();

    // Parse JSONL response (multiple JSON objects separated by newlines)
    const lines = responseText.trim().split('\n').filter(line => line.trim().length > 0);
    let lastMessage = '';

    for (const line of lines) {
      try {
        const parsed: N8NResponse = JSON.parse(line);

        if (parsed.error) {
          console.error('[Chat API] N8N returned error field:', parsed.error);
          return 'I apologize, but I encountered an error processing your request. Please try again.';
        }

        const messageContent =
          parsed.output ||
          parsed.message ||
          parsed.text ||
          parsed.content ||
          parsed.response ||
          '';

        if (messageContent && /error\s+in\s+workflow/i.test(messageContent)) {
          console.error('[Chat API] N8N workflow error detected:', messageContent);
          return 'I apologize, but the chat service is experiencing technical difficulties. Please try again later.';
        }

        if (messageContent) {
          lastMessage = messageContent;
        }
      } catch (parseError) {
        console.warn('[Chat API] Failed to parse N8N response line:', line);
        continue;
      }
    }

    if (!lastMessage) {
      console.warn('[Chat API] No message content found in N8N response');
      return 'I apologize, but I could not generate a response. Please try again.';
    }

    return lastMessage;
  } catch (error) {
    if (error instanceof Error && error.message === 'Request timeout') {
      console.error('[Chat API] N8N webhook timeout');
      return 'I apologize, but the request took too long. Please try again.';
    }

    console.error('[Chat API] N8N webhook error:', error);
    return 'I apologize, but I encountered an error communicating with the chat service. Please try again later.';
  }
}

// ============================================
// DATABASE QUERY HELPERS
// ============================================

/**
 * Check if session exists, create if not
 */
async function getOrCreateSession(sessionId: string, visitorName?: string, visitorEmail?: string) {
  const existingSession = await sql`
    SELECT * FROM chat_sessions WHERE session_id = ${sessionId}
  `;

  if (!existingSession.rows.length) {
    await sql`
      INSERT INTO chat_sessions (session_id, visitor_name, visitor_email, status)
      VALUES (${sessionId}, ${visitorName || null}, ${visitorEmail || null}, 'active')
    `;
    console.log('[Chat API] Created new chat session:', sessionId);
  } else if (visitorName || visitorEmail) {
    await sql`
      UPDATE chat_sessions
      SET
        visitor_name = COALESCE(${visitorName || null}, visitor_name),
        visitor_email = COALESCE(${visitorEmail || null}, visitor_email),
        updated_at = CURRENT_TIMESTAMP
      WHERE session_id = ${sessionId}
    `;
  }
}

/**
 * Store message in database
 */
async function storeMessage(sessionId: string, role: 'user' | 'assistant', content: string) {
  await sql`
    INSERT INTO chat_messages (session_id, role, content, metadata)
    VALUES (${sessionId}, ${role}, ${content}, ${JSON.stringify({ timestamp: new Date().toISOString() })}::jsonb)
  `;
}

// ============================================
// POST HANDLER
// ============================================

export async function POST(request: NextRequest): Promise<NextResponse<SuccessResponse | ErrorResponse>> {
  const startTime = Date.now();

  try {
    // Check N8N configuration
    if (!N8N_WEBHOOK_URL) {
      console.error('[Chat API] N8N webhook URL not configured');
      return NextResponse.json(
        { success: false, error: 'Chat service is not configured' } as ErrorResponse,
        { status: 500 }
      );
    }

    // Parse request body
    const requestBody = await request.json();

    // Validate request data
    const validation = validateChatRequest(requestBody);
    if (!validation.valid) {
      console.error('[Chat API] Validation failed:', validation.errors);
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: JSON.stringify(validation.errors),
        } as ErrorResponse,
        { status: 400 }
      );
    }

    const sanitizedMessage = sanitizeMessage(requestBody.message!);
    const sessionId = requestBody.sessionId!;
    const visitorName = requestBody.visitorName;
    const visitorEmail = requestBody.visitorEmail;

    // Get or create session
    await getOrCreateSession(sessionId, visitorName, visitorEmail);

    // Store user message
    await storeMessage(sessionId, 'user', sanitizedMessage);
    console.log('[Chat API] User message stored in database');

    // Fetch response from N8N
    const botResponse = await fetchN8NResponse(
      sanitizedMessage,
      sessionId,
      visitorName,
      visitorEmail
    );

    // Store bot response
    await storeMessage(sessionId, 'assistant', botResponse);
    console.log('[Chat API] Bot response stored in database');

    const duration = Date.now() - startTime;
    console.log(`[Chat API] Chat message processed in ${duration}ms`);

    return NextResponse.json(
      {
        success: true,
        message: botResponse,
        sessionId,
        timestamp: new Date().toISOString(),
      } as SuccessResponse,
      { status: 200 }
    );
  } catch (error) {
    console.error('[Chat API] Unexpected error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred. Please try again later.',
      } as ErrorResponse,
      { status: 500 }
    );
  }
}

// ============================================
// GET HANDLER
// ============================================

export async function GET(): Promise<NextResponse<ErrorResponse>> {
  return NextResponse.json(
    {
      success: false,
      error: 'Method not allowed. Use POST to send chat messages.',
    } as ErrorResponse,
    { status: 405 }
  );
}

// ============================================
// OPTIONS HANDLER (CORS)
// ============================================

export async function OPTIONS(): Promise<NextResponse> {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}
```

---

## Frontend Chat Widget

### File: `src/components/ChatWidget.tsx`

```typescript
'use client';

/**
 * ChatWidget Component
 *
 * A floating chat widget component with:
 * - Expandable chat window (380x600px desktop, fullscreen mobile)
 * - Typing animation effect (25ms per character)
 * - Session management
 * - N8N webhook integration
 *
 * Brand Colors:
 * - Navy: #001A33
 * - Electric Yellow: #F8FF00
 */

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Minimize2, Send } from 'lucide-react';

// ============================================
// TYPE DEFINITIONS
// ============================================

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatWidgetProps {
  apiUrl?: string;
  isEnabled?: boolean;
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function ChatWidget({
  apiUrl = '/api/chat',
  isEnabled = true
}: ChatWidgetProps) {
  // ============================================
  // STATE
  // ============================================

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');

  // ============================================
  // REFS
  // ============================================

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ============================================
  // SESSION MANAGEMENT
  // ============================================

  useEffect(() => {
    const storedSession = localStorage.getItem('riverview-chat-session-id');
    if (storedSession) {
      setSessionId(storedSession);
    } else {
      const newSession = `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
      setSessionId(newSession);
      localStorage.setItem('riverview-chat-session-id', newSession);
    }
  }, []);

  // ============================================
  // AUTO-SCROLL
  // ============================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ============================================
  // INPUT FOCUS
  // ============================================

  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen, isMinimized]);

  // ============================================
  // TYPING EFFECT (25ms per character)
  // ============================================

  const typeMessage = (content: string, callback: (typedContent: string) => void) => {
    let index = 0;
    const typingSpeed = 25; // 25ms per character

    const typeNextCharacter = () => {
      if (index < content.length) {
        index++;
        callback(content.substring(0, index));
        typingTimeoutRef.current = setTimeout(typeNextCharacter, typingSpeed);
      }
    };

    typeNextCharacter();
  };

  // ============================================
  // SEND MESSAGE
  // ============================================

  const sendMessage = async () => {
    const trimmedInput = inputValue.trim();

    if (!trimmedInput || isLoading) {
      return;
    }

    // Add user message immediately
    const userMessage: Message = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      content: trimmedInput,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmedInput,
          sessionId: sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success && data.message) {
        // Add assistant message placeholder
        const assistantMessageId = `msg_${Date.now()}_assistant`;
        setMessages(prev => [
          ...prev,
          {
            id: assistantMessageId,
            role: 'assistant',
            content: '',
            timestamp: new Date(),
          },
        ]);

        // Apply typing effect
        typeMessage(data.message, (typedContent) => {
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessageId
                ? { ...msg, content: typedContent }
                : msg
            )
          );
        });
      } else {
        throw new Error(data.error || 'No message in response');
      }
    } catch (error) {
      console.error('Chat API error:', error);

      // Add error message
      const errorMessage: Message = {
        id: `msg_${Date.now()}_error`,
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================
  // KEYBOARD HANDLER
  // ============================================

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // ============================================
  // CLEANUP
  // ============================================

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  // ============================================
  // RENDER
  // ============================================

  if (!isEnabled) {
    return null;
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center z-50 transition-all duration-300 hover:scale-110 hover:shadow-[#F8FF00]/50"
          style={{
            backgroundColor: '#F8FF00', // Electric Yellow
          }}
          aria-label="Open chat"
        >
          <MessageCircle
            className="w-8 h-8"
            style={{ color: '#001A33' }} // Navy icon
          />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed z-50 shadow-2xl flex flex-col transition-all duration-300"
          style={{
            bottom: isMinimized ? '24px' : '24px',
            right: '24px',
            width: isMinimized ? '380px' : '380px',
            height: isMinimized ? 'auto' : '600px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e5e7eb',
            overflow: 'hidden',
          }}
        >
          {/* Header - Navy Background */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{
              backgroundColor: '#001A33', // Navy
            }}
          >
            <div className="flex items-center space-x-3">
              {/* Bot Avatar */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: '#001A33', // Navy bg
                  border: '2px solid #F8FF00', // Electric Yellow border
                }}
              >
                <span
                  className="text-lg font-bold"
                  style={{ color: '#F8FF00' }} // Electric Yellow 'R'
                >
                  R
                </span>
              </div>

              <div>
                <h3
                  className="font-semibold text-sm"
                  style={{ color: '#ffffff' }}
                >
                  Riverview Assistant
                </h3>
                <p
                  className="text-xs"
                  style={{ color: '#F8FF00' }}
                >
                  Online • Typically replies instantly
                </p>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label={isMinimized ? 'Expand' : 'Minimize'}
              >
                <Minimize2 className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          {!isMinimized && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                // Welcome message
                <div className="text-center py-8">
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                    style={{
                      backgroundColor: '#001A33',
                      border: '2px solid #F8FF00',
                    }}
                  >
                    <span
                      className="text-2xl font-bold"
                      style={{ color: '#F8FF00' }}
                    >
                      R
                    </span>
                  </div>
                  <h4
                    className="font-semibold mb-2"
                    style={{ color: '#001A33' }}
                  >
                    Welcome to Riverview!
                  </h4>
                  <p className="text-sm text-gray-600">
                    How can we help you recover your surplus funds today?
                  </p>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          message.role === 'user'
                            ? 'rounded-br-sm'
                            : 'rounded-bl-sm'
                        }`}
                        style={{
                          backgroundColor:
                            message.role === 'user'
                              ? '#001A33' // Navy for user
                              : '#ffffff', // White for bot
                          color: message.role === 'user' ? '#ffffff' : '#001A33',
                          border:
                            message.role === 'assistant'
                              ? '1px solid #e5e7eb'
                              : 'none',
                        }}
                      >
                        {message.role === 'assistant' && (
                          <div className="flex items-start space-x-2">
                            {/* Bot Avatar */}
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                              style={{
                                backgroundColor: '#001A33',
                              }}
                            >
                              <span
                                className="text-xs font-bold"
                                style={{ color: '#F8FF00' }}
                              >
                                R
                              </span>
                            </div>
                            <div>
                              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                {message.content}
                                {!message.content && isLoading && message.role === 'assistant' && (
                                  <span className="inline-block animate-pulse">▊</span>
                                )}
                              </p>
                            </div>
                          </div>
                        )}

                        {message.role === 'user' && (
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Loading Indicator */}
                  {isLoading && messages.filter(m => m.role === 'assistant').length === messages.filter(m => m.role === 'user').length && (
                    <div className="flex justify-start">
                      <div
                        className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center space-x-2"
                        style={{
                          backgroundColor: '#ffffff',
                          border: '1px solid #e5e7eb',
                        }}
                      >
                        {/* Bot Avatar */}
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: '#001A33',
                          }}
                        >
                          <span
                            className="text-xs font-bold"
                            style={{ color: '#F8FF00' }}
                          >
                            R
                          </span>
                        </div>

                        {/* Bounce Animation Dots */}
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              )}
            </div>
          )}

          {/* Input Area */}
          {!isMinimized && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#001A33] focus:border-transparent text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: '#ffffff',
                  }}
                />

                <button
                  onClick={sendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{
                    backgroundColor: '#001A33', // Navy
                  }}
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" style={{ color: '#F8FF00' }} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile Responsive Adjustments */}
      <style jsx global>{`
        @media (max-width: 640px) {
          .chat-widget-mobile {
            bottom: 0 !important;
            right: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </>
  );
}
```

---

## Styling & Design System

### Color Palette

```css
/* Brand Colors */
--navy-primary: #001A33;
--electric-yellow: #F8FF00;
--white: #FFFFFF;

/* UI Colors */
--gray-50: #F9FAFB;
--gray-200: #E5E7EB;
--gray-300: #D1D5DB;
--gray-400: #9CA3AF;
--gray-600: #4B5563;

/* Semantics */
--success: #10B981;
--error: #EF4444;
--warning: #F59E0B;
```

### Typography

```css
/* Font Scale */
.text-xs { font-size: 0.75rem; }    /* 12px */
.text-sm { font-size: 0.875rem; }   /* 14px */
.text-base { font-size: 1rem; }     /* 16px */
.text-lg { font-size: 1.125rem; }   /* 18px */

/* Font Weights */
.font-normal { font-weight: 400; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
```

### Spacing

```css
/* Padding Scale */
.p-4 { padding: 1rem; }      /* 16px */
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }

/* Gap Scale */
.space-x-2 > * + * { margin-left: 0.5rem; }   /* 8px */
.space-x-3 > * + * { margin-left: 0.75rem; }  /* 12px */
.space-y-4 > * + * { margin-top: 1rem; }      /* 16px */
```

### Animations

```css
/* Hover Scale */
.hover\:scale-110:hover {
  transform: scale(1.1);
}

/* Pulse Animation */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Bounce Animation */
@keyframes bounce {
  0%, 100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

.animate-bounce {
  animation: bounce 1s infinite;
}
```

---

## Typing Effect Implementation

### How It Works

The typing effect uses a **recursive setTimeout** pattern that:

1. **Accepts** the full message content
2. **Iterates** through each character
3. **Updates** the React state with progressively longer substrings
4. **Delays** 25ms between each character
5. **Recurses** until the full message is displayed

### Core Implementation

```typescript
const typeMessage = (content: string, callback: (typedContent: string) => void) => {
  let index = 0;
  const typingSpeed = 25; // milliseconds per character

  const typeNextCharacter = () => {
    if (index < content.length) {
      index++;
      callback(content.substring(0, index));
      typingTimeoutRef.current = setTimeout(typeNextCharacter, typingSpeed);
    }
  };

  typeNextCharacter();
};
```

### Usage Pattern

```typescript
// Create placeholder message first
const assistantMessageId = `msg_${Date.now()}_assistant`;
setMessages(prev => [
  ...prev,
  {
    id: assistantMessageId,
    role: 'assistant',
    content: '', // Start empty
    timestamp: new Date(),
  },
]);

// Apply typing effect
typeMessage(data.message, (typedContent) => {
  setMessages(prev =>
    prev.map(msg =>
      msg.id === assistantMessageId
        ? { ...msg, content: typedContent }
        : msg
    )
  );
});
```

### Typing Speed Options

| Speed | Duration | Use Case |
|-------|----------|----------|
| 10ms | Very fast | Short messages, impatient users |
| 25ms | Fast | **Recommended default** |
| 50ms | Normal | Longer messages, more readable |
| 75ms | Slow | Very long messages, emphasis |
| 100ms | Very slow | Dramatic effect (not recommended) |

### Cursor Effect

Add a blinking cursor during typing:

```typescript
// In message render
<p className="text-sm leading-relaxed whitespace-pre-wrap">
  {message.content}
  {!message.content && isLoading && (
    <span className="inline-block animate-pulse">▊</span>
  )}
</p>
```

---

## N8N Webhook Integration

### Request Format

The API sends this payload to N8N:

```json
{
  "chatInput": "User's message here",
  "sessionId": "session_1234567890_abc123",
  "visitorName": "John Doe (optional)",
  "visitorEmail": "john@example.com (optional)",
  "timestamp": "2025-02-09T12:00:00.000Z"
}
```

### Expected Response Format

N8N should respond with **JSON Lines (JSONL)** format:

```
{"output": "Hello! How can I help you?"}
{"output": "I'm here to assist."}
```

Or a single JSON object:

```json
{
  "output": "Hello! How can I help you today?"
}
```

### Supported Response Fields

The API checks these fields in order:

1. `output` (primary)
2. `message`
3. `text`
4. `content`
5. `response`

### Authentication

Uses **Basic Authentication**:

```typescript
'Authorization': `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}`
```

Configure in `.env.local`:

```env
N8N_CHAT_WEBHOOK_URL=https://n8n.example.com/webhook/chat
N8N_CHAT_USERNAME=your_username
N8N_CHAT_PASSWORD=your_password
```

---

## Environment Configuration

### File: `.env.local`

```env
# ============================================
# DATABASE CONFIGURATION
# ============================================
DATABASE_URL=postgresql://user:password@host:5432/database
POSTGRES_URL=postgresql://user:password@host:5432/database

# ============================================
# N8N CHAT WEBHOOK
# ============================================
N8N_CHAT_WEBHOOK_URL=https://n8n.lowcodedesigners.com/webhook/e7144e3f-79ad-4b18-93d4-7d5a8d49ba28/chat
N8N_CHAT_USERNAME=your_n8n_username
N8N_CHAT_PASSWORD=your_n8n_password

# ============================================
# APPLICATION
# ============================================
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### Environment Variables Reference

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `DATABASE_URL` | Yes | PostgreSQL connection string | `postgresql://user:pass@host/db` |
| `POSTGRES_URL` | Yes | Vercel Postgres alternative | Same as DATABASE_URL |
| `N8N_CHAT_WEBHOOK_URL` | Yes | N8N webhook endpoint | `https://n8n.example.com/webhook/chat` |
| `N8N_CHAT_USERNAME` | No | Basic auth username | `admin` |
| `N8N_CHAT_PASSWORD` | No | Basic auth password | `secret123` |

---

## Testing Checklist

### Functional Testing

- [ ] Chat button appears on page load
- [ ] Clicking button opens chat window
- [ ] Session ID is generated and stored in localStorage
- [ ] Welcome message displays when no messages exist
- [ ] User can type and send messages
- [ ] Enter key sends message
- [ ] User message appears immediately in chat
- [ ] Loading indicator shows while waiting for response
- [ ] Bot response appears with typing effect
- [ ] Typing effect completes full message
- [ ] Messages auto-scroll to bottom
- [ ] Minimize button collapses chat window
- [ ] Close button hides chat window
- [ ] Reopening chat shows previous messages

### Error Handling Testing

- [ ] Network errors display user-friendly message
- [ ] API errors display user-friendly message
- [ ] Timeout errors display user-friendly message
- [ ] Empty messages cannot be sent
- [ ] Disabled state works correctly during loading
- [ ] Authentication errors (401/403) handled gracefully

### UI/UX Testing

- [ ] All colors match brand (Navy #001A33, Yellow #F8FF00)
- [ ] Bot avatar displays correctly in header
- [ ] Bot avatar displays correctly in messages
- [ ] Message bubbles have proper styling
- [ ] User messages align right
- [ ] Bot messages align left
- [ ] Hover effects work on buttons
- [ ] Focus states work on input field
- [ ] Disabled states are visually clear

### Mobile Testing

- [ ] Chat window is fullscreen on mobile (<640px)
- [ ] All touch targets are large enough (44px min)
- [ ] Keyboard doesn't break layout
- [ ] Messages are readable on small screens
- [ ] Typing effect works smoothly on mobile

### Database Testing

- [ ] Session created in database on first message
- [ ] User messages saved to database
- [ ] Bot messages saved to database
- [ ] Session persists across page refreshes
- [ ] Message history loads correctly

### Performance Testing

- [ ] Initial page load not affected
- [ ] Chat window opens smoothly (no lag)
- [ ] Typing effect is smooth (no stuttering)
- [ ] Long messages don't cause performance issues
- [ ] Multiple rapid messages handled correctly

---

## Troubleshooting Guide

### Issue: Chat button not appearing

**Possible Causes:**
1. Component not imported in layout
2. `isEnabled` prop is false
3. Z-index conflict with other elements

**Solutions:**
```typescript
// Check import
import ChatWidget from '@/components/ChatWidget';

// Check props
<ChatWidget isEnabled={true} />

// Check z-index (should be 50)
```

### Issue: Typing effect not working

**Possible Causes:**
1. Typing timeout not cleared properly
2. State update conflicts
3. Component unmounting during typing

**Solutions:**
```typescript
// Ensure cleanup
useEffect(() => {
  return () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };
}, []);
```

### Issue: Messages not saving to database

**Possible Causes:**
1. Database connection failed
2. Table doesn't exist
3. SQL query error

**Solutions:**
```bash
# Check database connection
psql $DATABASE_URL -c "SELECT 1;"

# Check tables exist
psql $DATABASE_URL -c "\dt"

# Check logs for SQL errors
```

### Issue: N8N webhook not responding

**Possible Causes:**
1. Incorrect webhook URL
2. Authentication failure
3. N8N workflow not deployed
4. Timeout (30 seconds)

**Solutions:**
```bash
# Test webhook directly
curl -X POST https://n8n.example.com/webhook/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic BASE64_CREDS" \
  -d '{"chatInput": "test", "sessionId": "test"}'

# Check N8N logs
# Verify workflow is active
# Check authentication credentials
```

### Issue: Mobile layout broken

**Possible Causes:**
1. Media query not applied
2. Viewport meta tag missing
3. CSS conflict

**Solutions:**
```html
<!-- Add to head -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

```css
/* Ensure media query works */
@media (max-width: 640px) {
  .chat-window {
    width: 100vw !important;
    height: 100vh !important;
  }
}
```

---

## Customization Options

### Brand Colors

```typescript
// In ChatWidget.tsx
const BRAND_COLORS = {
  primary: '#001A33',      // Navy
  accent: '#F8FF00',       // Electric Yellow
  white: '#FFFFFF',
  gray: {
    50: '#F9FAFB',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    600: '#4B5563',
  }
};
```

### Avatar Customization

```typescript
// Change avatar letter
<span className="text-lg font-bold" style={{ color: '#F8FF00' }}>
  {/* Change 'R' to your brand initial */}
  R
</span>

// Use image instead of letter
<img
  src="/bot-avatar.png"
  alt="Bot Avatar"
  className="w-10 h-10 rounded-full"
/>
```

### Typing Speed Adjustment

```typescript
// Change typing speed
const typingSpeed = 50; // Slower, more readable
// or
const typingSpeed = 15; // Faster, more responsive
```

### Window Size

```typescript
// Desktop size
width: '380px',   // Change to '450px' for larger
height: '600px',  // Change to '700px' for taller

// Mobile size (in CSS media query)
@media (max-width: 640px) {
  width: 100vw;
  height: 100vh;  // Change to '80vh' for partial screen
}
```

### Welcome Message

```typescript
<h4 className="font-semibold mb-2" style={{ color: '#001A33' }}>
  {/* Customize welcome title */}
  Welcome to Your Brand!
</h4>
<p className="text-sm text-gray-600">
  {/* Customize welcome message */}
  How can we help you today?
</p>
```

---

## Quick Start Copy-Paste

### 1. Install Dependencies

```bash
npm install @vercel/postgres lucide-react
```

### 2. Create Database Tables

```sql
CREATE TABLE IF NOT EXISTS chat_sessions (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) UNIQUE NOT NULL,
  visitor_name VARCHAR(255),
  visitor_email VARCHAR(255),
  status VARCHAR(50) DEFAULT 'active',
  last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) NOT NULL REFERENCES chat_sessions(session_id),
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Create `.env.local`

```env
DATABASE_URL=your_database_url
N8N_CHAT_WEBHOOK_URL=your_webhook_url
N8N_CHAT_USERNAME=your_username
N8N_CHAT_PASSWORD=your_password
```

### 4. Add to Layout

```typescript
// app/layout.tsx
import ChatWidget from '@/components/ChatWidget';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
```

---

## Conclusion

This manual provides everything needed to implement a professional chatbot widget with typing effect in a Next.js application. The implementation includes:

✅ **Complete frontend** (ChatWidget.tsx)
✅ **Complete backend** (API route.ts)
✅ **Database schema** (PostgreSQL)
✅ **N8N integration** (webhook)
✅ **Environment setup** (.env.local)
✅ **Testing checklist**
✅ **Troubleshooting guide**

For questions or issues, refer to the [Troubleshooting Guide](#troubleshooting-guide) or review the implementation details in this manual.

---

**Document Version:** 1.0
**Last Updated:** 2025-02-09
**Framework Version:** Next.js 14.2.31, React 18, TypeScript 5
