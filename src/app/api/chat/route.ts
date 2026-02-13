import { NextRequest, NextResponse } from 'next/server';

/**
 * Feature #190: Authenticated N8N Webhook API Route
 *
 * POST /api/chat
 *
 * Securely communicates with the N8N webhook using Basic Authentication.
 *
 * Environment Variables Required:
 * - N8N_CHAT_WEBHOOK_URL: N8N webhook URL
 * - N8N_CHAT_USERNAME: Basic auth username
 * - N8N_CHAT_PASSWORD: Basic auth password
 */

export async function POST(request: NextRequest) {
  let body: any = {};

  try {
    // Get environment variables
    const webhookUrl = process.env.N8N_CHAT_WEBHOOK_URL;
    const username = process.env.N8N_CHAT_USERNAME;
    const password = process.env.N8N_CHAT_PASSWORD;

    // Validate environment variables
    if (!webhookUrl || !username || !password) {
      console.error('[Feature #190] Missing N8N environment variables');
      return NextResponse.json(
        { error: 'Chat service configuration error' },
        { status: 500 }
      );
    }

    // Parse request body
    body = await request.json();
    const { message, sessionId } = body;

    // Validate required fields
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Generate or use provided session ID
    const chatSessionId = sessionId || crypto.randomUUID();

    console.log('[Feature #190] Sending message to N8N webhook:', {
      sessionId: chatSessionId,
      messageLength: message.length
    });

    // Feature #190: Basic Authentication with N8N webhook
    const authHeader = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');

    // Call N8N webhook with authentication
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader
      },
      body: JSON.stringify({
        chatInput: message,
        sessionId: chatSessionId
      })
    });

    // Handle non-200 responses (Feature #191: Error handling)
    if (!response.ok) {
      console.error('[Feature #190] N8N webhook returned non-200 status:', {
        status: response.status,
        statusText: response.statusText
      });

      return NextResponse.json(
        {
          error: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
          sessionId: chatSessionId
        },
        { status: response.status }
      );
    }

    // Parse N8N response
    const data = await response.json();

    console.log('[Feature #190] N8N webhook response received:', {
      sessionId: chatSessionId,
      responseKeys: Object.keys(data)
    });

    // Return successful response with session ID
    return NextResponse.json({
      ...data,
      sessionId: chatSessionId
    });

  } catch (error) {
    // Feature #191: Comprehensive error handling
    console.error('[Feature #190] Error processing chat message:', error);

    // Determine error type for user-friendly message
    let errorMessage = "Sorry, I'm having trouble connecting right now. Please try again in a moment.";

    if (error instanceof TypeError && error.message.includes('fetch')) {
      errorMessage = "Sorry, I can't reach the chat service right now. Please check your connection and try again.";
    } else if (error instanceof Error) {
      errorMessage = "Sorry, something went wrong. Please try again.";
    }

    return NextResponse.json(
      {
        error: errorMessage,
        sessionId: body?.sessionId || crypto.randomUUID()
      },
      { status: 500 }
    );
  }
}
