/**
 * Chat API Endpoint with N8N Integration
 *
 * POST /api/chat
 *
 * This endpoint receives chat messages from the widget,
 * stores them in PostgreSQL, forwards to n8n webhook,
 * and returns the AI response.
 *
 * Feature #5: Create Chat API Endpoint with N8N Integration
 */

import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { db } from '@/lib/db';

/**
 * N8N webhook configuration from environment variables
 */
const N8N_WEBHOOK_URL = process.env.N8N_CHAT_WEBHOOK_URL || '';
const N8N_USERNAME = process.env.N8N_CHAT_USERNAME || '';
const N8N_PASSWORD = process.env.N8N_CHAT_PASSWORD || '';

/**
 * Request timeout in milliseconds (30 seconds)
 */
const REQUEST_TIMEOUT = 30000;

/**
 * Type definition for chat message request
 */
interface ChatRequest {
  message: string;
  sessionId: string;
  visitorName?: string;
  visitorEmail?: string;
}

/**
 * Type definition for N8N webhook request
 */
interface N8NWebhookRequest {
  chatInput: string;
  sessionId: string;
  visitorName?: string;
  visitorEmail?: string;
  timestamp?: string;
}

/**
 * Type definition for N8N response
 */
interface N8NResponse {
  output?: string;
  message?: string;
  text?: string;
  content?: string;
  response?: string;
  error?: string;
}

/**
 * Type definition for API error response
 */
interface ErrorResponse {
  success: false;
  error: string;
  details?: string;
}

/**
 * Type definition for API success response
 */
interface SuccessResponse {
  success: true;
  message: string;
  sessionId: string;
  timestamp: string;
}

/**
 * Generate or validate session ID
 */
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

/**
 * Validate session ID format
 */
function isValidSessionId(sessionId: string): boolean {
  return typeof sessionId === 'string' && sessionId.length > 10 && sessionId.length < 255;
}

/**
 * Sanitize message input to prevent XSS attacks
 */
function sanitizeMessage(message: string): string {
  return message
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/'/g, "''") // Escape single quotes for SQL
    .substring(0, 10000); // Limit length to match database constraint
}

/**
 * Validate chat message request
 */
function validateChatRequest(data: Partial<ChatRequest>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  // Validate message
  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Message is required';
  } else if (data.message.trim().length > 10000) {
    errors.message = 'Message must be less than 10000 characters';
  }

  // Validate sessionId
  if (!data.sessionId || data.sessionId.trim().length === 0) {
    errors.sessionId = 'Session ID is required';
  } else if (!isValidSessionId(data.sessionId)) {
    errors.sessionId = 'Invalid session ID format';
  }

  // Validate visitorName (optional)
  if (data.visitorName && data.visitorName.length > 255) {
    errors.visitorName = 'Name must be less than 255 characters';
  }

  // Validate visitorEmail (optional)
  if (data.visitorEmail && data.visitorEmail.length > 255) {
    errors.visitorEmail = 'Email must be less than 255 characters';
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
    hasUsername: !!N8N_USERNAME,
    usernameLength: N8N_USERNAME?.length,
    hasPassword: !!N8N_PASSWORD,
    passwordLength: N8N_PASSWORD?.length,
  });

  try {
    // Create fetch with timeout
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
      console.error('[Chat API] N8N webhook HTTP error:', response.status, response.statusText);

      // Handle authentication errors specifically
      if (response.status === 401 || response.status === 403) {
        return 'I apologize, but the chat service is currently experiencing authentication issues. Please contact us directly at (813) 444-4241 or email contact@riverviewassetsrecoverygroup.com for immediate assistance.';
      }

      throw new Error(`N8N webhook returned ${response.status}: ${response.statusText}`);
    }

    // Read response as text to handle JSONL (JSON Lines) format
    const responseText = await response.text();
    console.log('[Chat API] N8N response received:', {
      status: response.status,
      contentType: response.headers.get('content-type'),
      responseLength: responseText.length,
      responseText: responseText.substring(0, 500), // Log first 500 chars
    });

    // Parse JSONL response (multiple JSON objects separated by newlines)
    const lines = responseText.trim().split('\n').filter(line => line.trim().length > 0);
    let lastMessage = '';

    for (const line of lines) {
      try {
        const parsed: N8NResponse = JSON.parse(line);

        // Check for error in N8N response first
        if (parsed.error) {
          console.error('[Chat API] N8N returned error field:', parsed.error);
          return 'I apologize, but I encountered an error processing your request. Please try again.';
        }

        // Extract message from various possible fields
        const messageContent =
          parsed.output ||
          parsed.message ||
          parsed.text ||
          parsed.content ||
          parsed.response ||
          '';

        // Check if the message itself is an error (case-insensitive check)
        if (messageContent && /error\s+in\s+workflow/i.test(messageContent)) {
          console.error('[Chat API] N8N workflow error detected:', messageContent);
          return 'I apologize, but the chat service is experiencing technical difficulties. Please try again later.';
        }

        if (messageContent) {
          lastMessage = messageContent;
          console.log('[Chat API] Extracted message content:', messageContent.substring(0, 100));
        }
      } catch (parseError) {
        console.warn('[Chat API] Failed to parse N8N response line:', line, parseError);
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

/**
 * POST handler for chat messages
 *
 * Request body:
 * {
 *   "message": string,
 *   "sessionId": string,
 *   "visitorName": string (optional),
 *   "visitorEmail": string (optional)
 * }
 */
export async function POST(request: NextRequest): Promise<NextResponse<SuccessResponse | ErrorResponse>> {
  const startTime = Date.now();

  try {
    // Check N8N configuration
    if (!N8N_WEBHOOK_URL) {
      console.error('[Chat API] N8N webhook URL not configured');
      return NextResponse.json(
        {
          success: false,
          error: 'Chat service is not configured',
        } as ErrorResponse,
        { status: 500 }
      );
    }

    // Parse request body
    let requestBody: Partial<ChatRequest>;
    try {
      requestBody = await request.json();
    } catch (parseError) {
      console.error('[Chat API] Failed to parse request body:', parseError);
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid JSON in request body',
        } as ErrorResponse,
        { status: 400 }
      );
    }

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

    // Sanitize message
    const sanitizedMessage = sanitizeMessage(requestBody.message!);
    const sessionId = requestBody.sessionId!;
    const visitorName = requestBody.visitorName;
    const visitorEmail = requestBody.visitorEmail;

    // Check if session exists, create if not
    try {
      const existingSession = await db.chatSessions.getBySessionId(sessionId);

      if (!existingSession.rows.length) {
        // Create new session
        await db.chatSessions.create({
          session_id: sessionId,
          visitor_name: visitorName,
          visitor_email: visitorEmail,
          status: 'active',
        });
        console.log('[Chat API] Created new chat session:', sessionId);
      } else if ((visitorName || visitorEmail) && existingSession.rows.length > 0) {
        // Update visitor info if provided
        await db.chatSessions.updateVisitorInfo(sessionId, {
          visitor_name: visitorName,
          visitor_email: visitorEmail,
        });
      }
    } catch (dbError) {
      console.error('[Chat API] Session check/creation error:', dbError);
      // Continue anyway - we can still process the message
    }

    // Store user message in database
    try {
      await db.chatMessages.insert({
        session_id: sessionId,
        role: 'user',
        content: sanitizedMessage,
        metadata: {
          timestamp: new Date().toISOString(),
        },
      });
      console.log('[Chat API] User message stored in database');
    } catch (dbError) {
      console.error('[Chat API] Failed to store user message:', dbError);
      // Continue anyway - we can still get a response
    }

    // Fetch response from N8N
    const botResponse = await fetchN8NResponse(
      sanitizedMessage,
      sessionId,
      visitorName,
      visitorEmail
    );

    // Store bot response in database
    try {
      await db.chatMessages.insert({
        session_id: sessionId,
        role: 'assistant',
        content: botResponse,
        metadata: {
          timestamp: new Date().toISOString(),
          source: 'n8n',
        },
      });
      console.log('[Chat API] Bot response stored in database');
    } catch (dbError) {
      console.error('[Chat API] Failed to store bot response:', dbError);
      // Continue anyway - we have the response to return
    }

    const duration = Date.now() - startTime;
    console.log(`[Chat API] Chat message processed in ${duration}ms`, {
      sessionId,
      messageLength: sanitizedMessage.length,
      responseLength: botResponse.length,
    });

    // Return success response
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
    // Catch any unexpected errors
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

/**
 * GET handler - Return method not allowed
 */
export async function GET(): Promise<NextResponse<ErrorResponse>> {
  return NextResponse.json(
    {
      success: false,
      error: 'Method not allowed. Use POST to send chat messages.',
    } as ErrorResponse,
    { status: 405 }
  );
}

/**
 * OPTIONS handler for CORS preflight requests
 */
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
