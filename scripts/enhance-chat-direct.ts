/**
 * Direct SQL executor for chat table enhancement
 */

import { config } from 'dotenv';
import { sql } from '@vercel/postgres';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function runEnhancement() {
  console.log('🚀 Enhancing chat tables...\n');

  try {
    // Add visitor_name column
    console.log('Adding visitor_name column...');
    await sql`
      ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS visitor_name VARCHAR(255)
    `;
    console.log('✅ visitor_name added');

    // Add visitor_email column
    console.log('Adding visitor_email column...');
    await sql`
      ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS visitor_email VARCHAR(255)
    `;
    console.log('✅ visitor_email added');

    // Create enum type
    console.log('Creating chat_session_status enum...');
    try {
      await sql`CREATE TYPE chat_session_status AS ENUM ('active', 'closed', 'archived')`;
      console.log('✅ enum created');
    } catch (e: any) {
      if (e.message.includes('already exists')) {
        console.log('⚠️  enum already exists');
      } else {
        throw e;
      }
    }

    // Add status column
    console.log('Adding status column...');
    try {
      await sql`
        ALTER TABLE chat_sessions ADD COLUMN status chat_session_status DEFAULT 'active'
      `;
      console.log('✅ status added');
    } catch (e: any) {
      if (e.message.includes('already exists')) {
        console.log('⚠️  status column already exists');
      } else {
        throw e;
      }
    }

    // Add last_activity column
    console.log('Adding last_activity column...');
    await sql`
      ALTER TABLE chat_sessions ADD COLUMN IF NOT EXISTS last_activity TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    `;
    console.log('✅ last_activity added');

    // Add email validation constraint
    console.log('Adding email validation constraint...');
    try {
      await sql`
        ALTER TABLE chat_sessions
        ADD CONSTRAINT visitor_email_format CHECK (
          visitor_email IS NULL OR
          visitor_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
        )
      `;
      console.log('✅ email constraint added');
    } catch (e: any) {
      if (e.message.includes('already exists')) {
        console.log('⚠️  email constraint already exists');
      } else {
        throw e;
      }
    }

    // Create message_role enum
    console.log('Creating message_role enum...');
    try {
      await sql`CREATE TYPE message_role AS ENUM ('user', 'assistant', 'system')`;
      console.log('✅ message_role enum created');
    } catch (e: any) {
      if (e.message.includes('already exists')) {
        console.log('⚠️  message_role enum already exists');
      } else {
        throw e;
      }
    }

    // Add metadata column to chat_messages
    console.log('Adding metadata column...');
    await sql`
      ALTER TABLE chat_messages ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT '{}'
    `;
    console.log('✅ metadata added');

    // Add content constraints
    console.log('Adding content constraints...');
    try {
      await sql`
        ALTER TABLE chat_messages
        ADD CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0)
      `;
      console.log('✅ content_not_empty constraint added');
    } catch (e: any) {
      if (e.message.includes('already exists')) {
        console.log('⚠️  content_not_empty constraint already exists');
      } else {
        throw e;
      }
    }

    try {
      await sql`
        ALTER TABLE chat_messages
        ADD CONSTRAINT content_max_length CHECK (LENGTH(content) <= 10000)
      `;
      console.log('✅ content_max_length constraint added');
    } catch (e: any) {
      if (e.message.includes('already exists')) {
        console.log('⚠️  content_max_length constraint already exists');
      } else {
        throw e;
      }
    }

    // Rename created_at to timestamp if needed
    console.log('Checking timestamp column...');
    const timestampCheck = await sql`
      SELECT 1 FROM information_schema.columns
      WHERE table_name = 'chat_messages' AND column_name = 'timestamp'
    `;
    if (timestampCheck.rows.length === 0) {
      console.log('Renaming created_at to timestamp...');
      await sql`ALTER TABLE chat_messages RENAME COLUMN created_at TO timestamp`;
      console.log('✅ renamed to timestamp');
    } else {
      console.log('⚠️  timestamp column already exists');
    }

    // Create indexes
    console.log('\nCreating indexes...');

    const indexes = [
      'CREATE INDEX IF NOT EXISTS idx_chat_sessions_status ON chat_sessions(status)',
      'CREATE INDEX IF NOT EXISTS idx_chat_sessions_last_activity ON chat_sessions(last_activity DESC)',
      'CREATE INDEX IF NOT EXISTS idx_chat_sessions_status_last_activity ON chat_sessions(status, last_activity DESC)',
      'CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id_timestamp ON chat_messages(session_id, timestamp ASC)',
      'CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp ON chat_messages(timestamp DESC)',
      'CREATE INDEX IF NOT EXISTS idx_chat_messages_role ON chat_messages(role)',
      'CREATE INDEX IF NOT EXISTS idx_chat_messages_metadata ON chat_messages USING GIN (metadata)'
    ];

    for (const indexSql of indexes) {
      await sql.query(indexSql);
      console.log(`✅ Index created`);
    }

    // Create trigger function
    console.log('\nCreating trigger function...');
    await sql`
      CREATE OR REPLACE FUNCTION update_session_last_activity()
      RETURNS TRIGGER AS $$
      BEGIN
        UPDATE chat_sessions
        SET last_activity = CURRENT_TIMESTAMP
        WHERE session_id = NEW.session_id;
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql
    `;
    console.log('✅ Function created');

    // Create trigger
    console.log('Creating trigger...');
    try {
      await sql`
        DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages
      `;
      await sql`
        CREATE TRIGGER update_chat_session_activity
        AFTER INSERT ON chat_messages
        FOR EACH ROW
        EXECUTE FUNCTION update_session_last_activity()
      `;
      console.log('✅ Trigger created');
    } catch (e: any) {
      console.log('⚠️  Trigger setup:', e.message);
    }

    // Verify structure
    console.log('\n🔍 Verifying enhanced structure...\n');

    const columnsResult = await sql`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name IN ('chat_sessions', 'chat_messages')
      AND table_schema = 'public'
      ORDER BY table_name, column_name
    `;

    console.log('✅ Enhanced table structure:');
    columnsResult.rows.forEach(row => {
      console.log(`   - ${row.column_name}: ${row.data_type}`);
    });

    console.log('\n' + '='.repeat(70));
    console.log('🎉 ENHANCEMENT COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(70));

    process.exit(0);

  } catch (error: any) {
    console.error('\n❌ Enhancement failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

runEnhancement();
