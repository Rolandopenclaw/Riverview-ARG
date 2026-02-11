import { NextRequest, NextResponse } from 'next/server';

const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || '';
const N8N_USERNAME = process.env.NEXT_PUBLIC_N8N_USERNAME || 'riverview_chat_bot';
const N8N_PASSWORD = process.env.NEXT_PUBLIC_N8N_PASSWORD || 'testingcredentialssecurity2026';

export async function POST(request: NextRequest) {
  try {
    if (!N8N_WEBHOOK_URL) {
      return NextResponse.json(
        { error: 'Chat service not configured' },
        { status: 500 }
      );
    }

    // Parse the incoming request body
    const body = await request.json();

    // Log incoming request for debugging
    console.log('[Chat API] Received request:', {
      timestamp: new Date().toISOString(),
      messageCount: body.messages?.length || 0,
      sessionId: body.sessionId || 'none'
    });

    // Create Basic Auth header
    const authHeader = `Basic ${Buffer.from(`${N8N_USERNAME}:${N8N_PASSWORD}`).toString('base64')}`;

    // Forward request to N8N webhook with authentication
    const n8nResponse = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
        'X-Source': 'riverview-website'
      },
      body: JSON.stringify(body)
    });

    // Log N8N response status
    console.log('[Chat API] N8N Response status:', n8nResponse.status);

    if (!n8nResponse.ok) {
      const errorText = await n8nResponse.text();
      console.error('[Chat API] N8N error response:', {
        status: n8nResponse.status,
        statusText: n8nResponse.statusText,
        body: errorText
      });

      return NextResponse.json(
        { error: `Chat service error: ${n8nResponse.statusText}` },
        { status: n8nResponse.status }
      );
    }

    // Parse N8N response
    const n8nData = await n8nResponse.json();

    console.log('[Chat API] N8N success response:', {
      responseType: typeof n8nData,
      hasOutput: !!n8nData.output
    });

    // Return N8N response to client
    return NextResponse.json(n8nData);

  } catch (error) {
    console.error('[Chat API] Error processing request:', error);

    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
