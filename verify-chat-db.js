/**
 * Quick verification script to check if chat messages were stored
 */

const { sql } = require('@vercel/postgres');

async function checkChatMessages() {
  try {
    const result = await sql`
      SELECT id, session_id, role, LEFT(content, 80) as content_preview, timestamp
      FROM chat_messages
      ORDER BY timestamp DESC
      LIMIT 5
    `;

    console.log('\n=== Recent Chat Messages ===');
    console.log(`Total messages found: ${result.rows.length}`);

    if (result.rows.length > 0) {
      result.rows.forEach((msg, index) => {
        console.log(`\n${index + 1}. Message ID: ${msg.id}`);
        console.log(`   Session: ${msg.session_id}`);
        console.log(`   Role: ${msg.role}`);
        console.log(`   Content: ${msg.content_preview}...`);
        console.log(`   Timestamp: ${msg.timestamp}`);
      });
    } else {
      console.log('No messages found in database');
    }

    process.exit(0);
  } catch (error) {
    console.error('Database query error:', error);
    process.exit(1);
  }
}

checkChatMessages();
