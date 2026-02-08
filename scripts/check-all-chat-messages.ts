import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkAllChatData() {
  try {
    console.log('🔍 Checking all recent chat activity...\n');

    // Check recent messages across all sessions
    const messagesResult = await sql`
      SELECT id, session_id, role, content, timestamp
      FROM chat_messages
      ORDER BY timestamp DESC
      LIMIT 10
    `;

    console.log('Found', messagesResult.rows.length, 'recent chat messages:');
    messagesResult.rows.forEach(row => {
      console.log(`  ${row.role === 'user' ? '👤' : '🤖'} [Session ${row.session_id}] ${row.role}: ${row.content.substring(0, 60)}`);
    });

    if (messagesResult.rows.length > 0) {
      console.log('\n✅ Chat messages table is working!');
      console.log(`\n📊 Total messages found: ${messagesResult.rows.length}`);
      process.exit(0);
    } else {
      console.log('\n⚠️  No chat messages found in database');
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

checkAllChatData();
