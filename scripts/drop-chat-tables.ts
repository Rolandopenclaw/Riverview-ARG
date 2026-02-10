/**
 * Script to Drop Chat Tables
 *
 * This script drops the chat_sessions and chat_messages tables from the database.
 * These tables were used for the old chat widget implementation and are no longer needed
 * since the site now uses the N8N webhook-based chat widget.
 *
 * Usage: npx tsx scripts/drop-chat-tables.ts
 */

import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

// Load environment variables
config({ path: '.env.local' });

async function dropChatTables() {
  try {
    console.log('🔧 Starting chat tables cleanup...\n');

    // Step 1: Drop chat_messages table first (due to foreign key dependency)
    console.log('Step 1: Dropping chat_messages table...');
    const dropMessagesResult = await sql`
      DROP TABLE IF EXISTS chat_messages CASCADE
    `;

    if (dropMessagesResult.rows.length > 0) {
      console.log('  ✅ chat_messages table dropped successfully');
    } else {
      console.log('  ℹ️  chat_messages table did not exist or was already dropped');
    }

    // Step 2: Drop chat_sessions table
    console.log('\nStep 2: Dropping chat_sessions table...');
    const dropSessionsResult = await sql`
      DROP TABLE IF EXISTS chat_sessions CASCADE
    `;

    if (dropSessionsResult.rows.length > 0) {
      console.log('  ✅ chat_sessions table dropped successfully');
    } else {
      console.log('  ℹ️  chat_sessions table did not exist or was already dropped');
    }

    // Step 3: Drop custom enum types
    console.log('\nStep 3: Dropping custom enum types...');

    try {
      await sql`DROP TYPE IF EXISTS chat_session_status CASCADE`;
      console.log('  ✅ chat_session_status enum type dropped');
    } catch (error) {
      console.log('  ℹ️  chat_session_status enum type did not exist');
    }

    try {
      await sql`DROP TYPE IF EXISTS message_role CASCADE`;
      console.log('  ✅ message_role enum type dropped');
    } catch (error) {
      console.log('  ℹ️  message_role enum type did not exist');
    }

    // Step 4: Drop the trigger function
    console.log('\nStep 4: Dropping trigger function...');
    try {
      await sql`DROP FUNCTION IF EXISTS update_session_last_activity CASCADE`;
      console.log('  ✅ update_session_last_activity function dropped');
    } catch (error) {
      console.log('  ℹ️  update_session_last_activity function did not exist');
    }

    // Step 5: Verify tables are gone
    console.log('\nStep 5: Verifying tables are dropped...');
    const checkResult = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;

    if (checkResult.rows.length === 0) {
      console.log('  ✅ Verification complete: No chat tables found in database');
    } else {
      console.log('  ⚠️  Warning: Found remaining tables:', checkResult.rows);
    }

    console.log('\n✅ Chat tables cleanup completed successfully!');
    console.log('\nDropped:');
    console.log('  • chat_messages table');
    console.log('  • chat_sessions table');
    console.log('  • chat_session_status enum type');
    console.log('  • message_role enum type');
    console.log('  • update_session_last_activity function');
    console.log('\n🎉 Database cleanup complete!');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error dropping chat tables:', error);
    process.exit(1);
  }
}

// Run the script
dropChatTables();
