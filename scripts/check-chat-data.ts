import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkChatData() {
  try {
    console.log('🔍 Checking chat sessions and messages...\n');

    // Check recent sessions
    const sessionsResult = await sql`
      SELECT id, session_id, status, created_at
      FROM chat_sessions
      ORDER BY created_at DESC
      LIMIT 3
    `;

    console.log('Found', sessionsResult.rows.length, 'recent chat sessions:');
    sessionsResult.rows.forEach(row => {
      console.log('  💬', `Session ID: ${row.id}, UUID: ${row.session_id}, Status: ${row.status}`);
    });

    // Check recent messages from the latest session
    if (sessionsResult.rows.length > 0) {
      const latestSessionId = sessionsResult.rows[0].id;

      const messagesResult = await sql`
        SELECT id, session_id, role, content, timestamp
        FROM chat_messages
        WHERE session_id = ${latestSessionId}
        ORDER BY timestamp ASC
      `;

      console.log('\nMessages in latest session:');
      messagesResult.rows.forEach(row => {
        console.log(`  ${row.role === 'user' ? '👤' : '🤖'} ${row.role}: ${row.content.substring(0, 50)}...`);
      });

      if (messagesResult.rows.length >= 2) {
        console.log('\n✅ Chat sessions and messages tables are working!');
        process.exit(0);
      } else {
        console.log('\n⚠️  Expected at least 2 messages (user + assistant), found', messagesResult.rows.length);
        process.exit(1);
      }
    } else {
      console.log('\n⚠️  No chat sessions found');
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

checkChatData();
