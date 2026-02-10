import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkTables() {
  try {
    const result = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('chat_sessions', 'chat_messages')
    `;
    console.log('Tables found:', result.rows.map(r => r.table_name));

    if (result.rows.length === 0) {
      console.log('No chat tables found. Creating them...');

      // Create chat_sessions table
      await sql`
        CREATE TYPE chat_session_status AS ENUM ('active', 'closed', 'archived')
      `;
      await sql`
        CREATE TABLE chat_sessions (
          id SERIAL PRIMARY KEY,
          session_id VARCHAR(255) NOT NULL UNIQUE,
          visitor_name VARCHAR(255),
          visitor_email VARCHAR(255),
          status chat_session_status DEFAULT 'active',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          last_activity TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )
      `;
      console.log('Created chat_sessions table');

      // Create chat_messages table
      await sql`
        CREATE TYPE message_role AS ENUM ('user', 'assistant', 'system')
      `;
      await sql`
        CREATE TABLE chat_messages (
          id SERIAL PRIMARY KEY,
          session_id INTEGER NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
          role message_role NOT NULL,
          content TEXT NOT NULL,
          metadata JSONB DEFAULT '{}',
          timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )
      `;
      console.log('Created chat_messages table');

      // Create indexes
      await sql`CREATE INDEX idx_chat_sessions_session_id ON chat_sessions(session_id)`;
      await sql`CREATE INDEX idx_chat_sessions_status ON chat_sessions(status)`;
      await sql`CREATE INDEX idx_chat_messages_session_id ON chat_messages(session_id, timestamp ASC)`;
      console.log('Created indexes');

      console.log('✅ Chat tables created successfully!');
    } else {
      console.log('✅ Chat tables already exist');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkTables();
