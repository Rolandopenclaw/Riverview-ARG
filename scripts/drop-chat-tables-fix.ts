import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function dropChatTables() {
  console.log('🔧 Starting chat tables cleanup...');

  try {
    // Drop triggers
    console.log('Dropping triggers...');
    await sql`DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages`;
    await sql`DROP TRIGGER IF EXISTS update_chat_sessions_updated_at ON chat_sessions`;

    // Drop functions
    console.log('Dropping functions...');
    await sql`DROP FUNCTION IF EXISTS update_session_last_activity()`;

    // Drop indexes for chat_messages
    console.log('Dropping chat_messages indexes...');
    await sql`DROP INDEX IF EXISTS idx_chat_messages_metadata`;
    await sql`DROP INDEX IF EXISTS idx_chat_messages_role`;
    await sql`DROP INDEX IF EXISTS idx_chat_messages_timestamp`;
    await sql`DROP INDEX IF EXISTS idx_chat_messages_session_id`;
    await sql`DROP INDEX IF EXISTS idx_chat_messages_session_id_timestamp`;
    await sql`DROP INDEX IF EXISTS idx_chat_messages_created_at`;

    // Drop indexes for chat_sessions
    console.log('Dropping chat_sessions indexes...');
    await sql`DROP INDEX IF EXISTS idx_chat_sessions_status_last_activity`;
    await sql`DROP INDEX IF EXISTS idx_chat_sessions_last_activity`;
    await sql`DROP INDEX IF EXISTS idx_chat_sessions_status`;
    await sql`DROP INDEX IF EXISTS idx_chat_sessions_session_id`;

    // Drop tables (in correct order due to foreign key constraints)
    console.log('Dropping tables...');
    await sql`DROP TABLE IF EXISTS chat_messages CASCADE`;
    await sql`DROP TABLE IF EXISTS chat_sessions CASCADE`;

    // Drop custom enum types
    console.log('Dropping enum types...');
    await sql`DROP TYPE IF EXISTS message_role`;
    await sql`DROP TYPE IF EXISTS chat_session_status`;

    console.log('✅ SUCCESS: Chat tables dropped successfully!');

    // Verify the tables are gone
    const result = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;

    if (result.rows.length === 0) {
      console.log('✅ VERIFICATION: Confirmed chat_sessions and chat_messages tables no longer exist');
      process.exit(0);
    } else {
      console.log('❌ VERIFICATION FAILED: Found chat tables:', result.rows);
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Error dropping chat tables:', error);
    process.exit(1);
  }
}

dropChatTables();
