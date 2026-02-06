/**
 * Verify chat data in database
 */

import { config } from 'dotenv';
config({ path: '.env.local' });

import { sql } from '@vercel/postgres';

async function verifyChatData() {
  console.log('\n🔍 Verifying Chat Data in Database\n');

  try {
    // Check recent chat sessions
    const sessions = await sql`
      SELECT
        session_id,
        visitor_name,
        visitor_email,
        status,
        created_at
      FROM chat_sessions
      ORDER BY created_at DESC
      LIMIT 5
    `;

    console.log('📋 Recent Chat Sessions:');
    console.log('─'.repeat(80));
    if (sessions.rows.length === 0) {
      console.log('No sessions found');
    } else {
      for (const session of sessions.rows) {
        console.log(`\nSession ID: ${session.session_id}`);
        console.log(`Visitor: ${session.visitor_name || 'N/A'} (${session.visitor_email || 'N/A'})`);
        console.log(`Status: ${session.status}`);
        console.log(`Created: ${session.created_at}`);
      }
    }

    // Check recent chat messages
    console.log('\n\n💬 Recent Chat Messages:');
    console.log('─'.repeat(80));

    const messages = await sql`
      SELECT
        session_id,
        role,
        LEFT(content, 100) as content_preview,
        timestamp
      FROM chat_messages
      ORDER BY timestamp DESC
      LIMIT 10
    `;

    if (messages.rows.length === 0) {
      console.log('No messages found');
    } else {
      for (const msg of messages.rows) {
        console.log(`\n[${msg.role.toUpperCase()}] ${msg.session_id}`);
        console.log(`Time: ${msg.timestamp}`);
        console.log(`Content: ${msg.content_preview}${msg.content && msg.content.length >= 100 ? '...' : ''}`);
      }
    }

    // Count total messages
    const countResult = await sql`
      SELECT COUNT(*) as count FROM chat_messages
    `;
    console.log(`\n\n📊 Total messages in database: ${countResult.rows[0].count}`);

    // Count sessions with test prefix
    const testSessionsResult = await sql`
      SELECT COUNT(*) as count FROM chat_sessions WHERE session_id LIKE 'test-%'
    `;
    console.log(`📊 Test sessions created: ${testSessionsResult.rows[0].count}`);

    console.log('\n✅ Database verification complete\n');

  } catch (error) {
    console.error('❌ Database error:', error);
  }
}

verifyChatData();
