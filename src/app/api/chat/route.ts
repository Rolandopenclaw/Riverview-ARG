import { NextRequest, NextResponse } from 'next/server';

// N8N webhook configuration
const N8N_WEBHOOK_URL = process.env.N8N_CHAT_WEBHOOK_URL ||
  'https://n8n.lowcodedesigners.com/webhook/e7144e3f-79ad-4b18-93d4-7d5a8d49ba28/chat';

// N8N webhook credentials (if needed)
const N8N_USERNAME = process.env.N8N_CHAT_USERNAME;
const N8N_PASSWORD = process.env.N8N_CHAT_PASSWORD;

interface ChatMessage {
  sessionId: string;
  message: string;
  timestamp?: string;
}

interface N8NWebhookRequest {
  chatInput: string;
  sessionId: string;
}

interface N8NWebhookResponse {
  output?: string;
  text?: string;
  error?: string;
}

// Helper function to parse JSONL or JSON response
function parseN8NResponse(text: string): string {
  const lines = text.trim().split('\n');
  const responses: string[] = [];

  for (const line of lines) {
    if (!line.trim()) continue;

    try {
      // Try parsing as JSONL (JSON Lines)
      const parsed = JSON.parse(line) as N8NWebhookResponse;
      if (parsed.output) {
        responses.push(parsed.output);
      } else if (parsed.text) {
        responses.push(parsed.text);
      }
    } catch {
      // If not JSON, treat as plain text
      responses.push(line);
    }
  }

  // Combine all responses or return single response
  return responses.length > 0 ? responses.join('\n') : text;
}

// POST handler for chat messages
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ChatMessage;
    const { message, sessionId } = body;

    // Validate request
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (!sessionId || typeof sessionId !== 'string') {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    console.log('[Chat API] Received message:', {
      sessionId,
      messageLength: message.length,
    });

    // Prepare request to N8N webhook
    const n8nPayload: N8NWebhookRequest = {
      chatInput: message,
      sessionId,
    };

    // Prepare headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add Basic Auth if credentials are available
    if (N8N_USERNAME && N8N_PASSWORD) {
      const auth = Buffer.from(`${N8N_USERNAME}:${N8N_PASSWORD}`).toString('base64');
      headers.Authorization = `Basic ${auth}`;
    }

    console.log('[Chat API] Sending request to N8N webhook:', {
      url: N8N_WEBHOOK_URL,
      hasAuth: !!headers.Authorization,
      username: N8N_USERNAME || 'NOT_SET',
      passwordLength: N8N_PASSWORD?.length || 0,
      authHeader: headers.Authorization?.substring(0, 20) + '...',
    });

    // Forward request to N8N webhook with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000); // 25 second timeout

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(n8nPayload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      console.log('[Chat API] N8N webhook response:', {
        status: response.status,
        statusText: response.statusText,
      });

      if (!response.ok) {
        console.error('[Chat API] N8N webhook HTTP error:', response.status, response.statusText);

        // Provide more helpful error messages
        let errorMessage = `N8N returned ${response.status}: ${response.statusText}`;
        if (response.status === 401 || response.status === 403) {
          errorMessage = 'Authentication failed - Invalid N8N credentials';
        } else if (response.status === 504) {
          errorMessage = 'N8N webhook timeout';
        }

        return NextResponse.json(
          {
            error: 'N8N webhook error',
            message: errorMessage,
            status: response.status,
          },
          { status: response.status }
        );
      }

      // Get response text
      const responseText = await response.text();

      if (!responseText) {
        return NextResponse.json(
          { error: 'Empty response from N8N' },
          { status: 500 }
        );
      }

      // Parse N8N response (handles both JSONL and plain JSON)
      const parsedResponse = parseN8NResponse(responseText);

      console.log('[Chat API] Successfully parsed N8N response:', {
        responseLength: parsedResponse.length,
      });

      // Return formatted response
      return NextResponse.json({
        success: true,
        response: parsedResponse,
        sessionId,
      });

    } catch (fetchError) {
      clearTimeout(timeoutId);

      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        console.error('[Chat API] N8N webhook timeout');
        return NextResponse.json(
          {
            error: 'N8N webhook timeout',
            message: 'Request to N8N timed out after 25 seconds',
          },
          { status: 504 }
        );
      }

      throw fetchError;
    }

  } catch (error) {
    console.error('[Chat API] Error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// OPTIONS handler for CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
