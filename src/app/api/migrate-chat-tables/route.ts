/**
 * API Route: Migrate Chat Tables to Database
 *
 * POST /api/migrate-chat-tables
 *
 * This endpoint creates chat_sessions and chat_messages tables
 * into the PostgreSQL database.
 *
 * This restores the chat tables that were previously rolled back during the N8N CDN migration.
 */

import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import fs from 'fs';
import path from 'path';

export async function POST() {
  try {
    console.log('🚀 Starting chat tables creation...\n');

    // Read migration SQL file
    const migrationPath = path.join(process.cwd(), 'migrations', '002_create_chat_tables_v2.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf-8');

    // Execute migration (split by semicolons to handle multiple statements)
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    let executedCount = 0;
    for (const statement of statements) {
      try {
        await sql.query(statement);
        executedCount++;
      } catch (error: any) {
        // Ignore "already exists" errors for idempotent migrations
        if (!error.message.includes('already exists') &&
            !error.message.includes('IF NOT EXISTS') &&
            !error.message.includes('duplicate key')) {
          console.error('Error executing statement:', error.message);
          throw error;
        }
      }
    }

    console.log(`✅ Chat tables created successfully (${executedCount} statements executed)\n`);

    return NextResponse.json({
      success: true,
      message: 'Chat tables created successfully',
      tablesCreated: ['chat_sessions', 'chat_messages'],
      typesCreated: ['message_role', 'chat_session_status'],
      statementsExecuted: executedCount,
      nextSteps: [
        'Chat sessions and messages tables are now available for N8N integration',
        'Use /api/chat endpoint for chat operations',
      ],
    });
  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Allow GET to check status
export async function GET() {
  try {
    // Check if chat tables exist
    const sessionsResult = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'chat_sessions'
      )
    `;
    const messagesResult = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'chat_messages'
      )
    `;

    const sessionsExist = sessionsResult.rows[0].exists;
    const messagesExist = messagesResult.rows[0].exists;

    if (sessionsExist && messagesExist) {
      // Get counts
      const sessionsCount = await sql`SELECT COUNT(*) as count FROM chat_sessions`;
      const messagesCount = await sql`SELECT COUNT(*) as count FROM chat_messages`;

      return NextResponse.json({
        success: true,
        tablesExist: true,
        chatSessions: {
          tableExists: true,
          count: sessionsCount.rows[0].count,
        },
        chatMessages: {
          tableExists: true,
          count: messagesCount.rows[0].count,
        },
        message: `Chat tables exist with ${sessionsCount.rows[0].count} sessions and ${messagesCount.rows[0].count} messages`,
      });
    }

    return NextResponse.json({
      success: true,
      tablesExist: false,
      chatSessions: { tableExists: sessionsExist },
      chatMessages: { tableExists: messagesExist },
      message: 'Chat tables do not exist yet. POST to create them.',
    });
  } catch (error) {
    console.error('Status check error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
