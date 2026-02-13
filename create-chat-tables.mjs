import { config } from 'dotenv';
import { sql } from '@vercel/postgres';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function createChatTables() {
  try {
    console.log('🚀 Starting chat tables creation...\n');

    // Drop types if they exist
    await sql`DROP TYPE IF EXISTS message_role CASCADE`;
    await sql`DROP TYPE IF EXISTS chat_session_status CASCADE`;
    console.log('✅ Dropped existing types (if any)');

    // Create types
    await sql`CREATE TYPE message_role AS ENUM ('user', 'assistant', 'system')`;
    await sql`CREATE TYPE chat_session_status AS ENUM ('active', 'archived', 'abandoned')`;
    console.log('✅ Created enum types');

    // Create chat_sessions table
    await sql`
      CREATE TABLE IF NOT EXISTS chat_sessions (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(255) UNIQUE NOT NULL,
        status chat_session_status DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        metadata JSONB DEFAULT '{}'::jsonb
      )
    `;
    console.log('✅ Created chat_sessions table');

    // Create chat_messages table
    await sql`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(255) NOT NULL,
        role message_role NOT NULL,
        content TEXT NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        metadata JSONB DEFAULT '{}'::jsonb,
        CONSTRAINT fk_chat_messages_session
          FOREIGN KEY (session_id)
          REFERENCES chat_sessions(session_id)
          ON DELETE CASCADE
      )
    `;
    console.log('✅ Created chat_messages table');

    // Create indexes for chat_sessions
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id ON chat_sessions(session_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_sessions_status ON chat_sessions(status)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_sessions_last_activity ON chat_sessions(last_activity DESC)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_sessions_status_last_activity ON chat_sessions(status, last_activity DESC)`;
    console.log('✅ Created indexes for chat_sessions');

    // Create indexes for chat_messages
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages(session_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp ON chat_messages(timestamp DESC)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id_timestamp ON chat_messages(session_id, timestamp DESC)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_messages_role ON chat_messages(role)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_chat_messages_metadata ON chat_messages USING GIN(metadata)`;
    console.log('✅ Created indexes for chat_messages');

    // Create function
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
    console.log('✅ Created update_session_last_activity function');

    // Drop trigger if exists
    await sql`DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages`;

    // Create trigger
    await sql`
      CREATE TRIGGER update_chat_session_activity
      AFTER INSERT ON chat_messages
      FOR EACH ROW
      EXECUTE FUNCTION update_session_last_activity()
    `;
    console.log('✅ Created trigger for automatic last_activity updates');

    console.log('\n✅ All chat tables created successfully!\n');
    console.log('Tables created:');
    console.log('  - chat_sessions');
    console.log('  - chat_messages');
    console.log('  - Types: message_role, chat_session_status');
    console.log('  - Indexes: 9 total');
    console.log('  - Function: update_session_last_activity()');
    console.log('  - Trigger: update_chat_session_activity');

  } catch (error) {
    console.error('❌ Error creating chat tables:', error);
    process.exit(1);
  }
}

createChatTables();
