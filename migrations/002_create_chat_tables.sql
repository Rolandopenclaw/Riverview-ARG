-- Migration: Create chat_sessions and chat_messages tables
-- Database: Neon PostgreSQL (Vercel Postgres)
-- Date: 2026-02-13
-- Description: Tables for storing chat sessions and message history for N8N integration
-- This restores the chat tables that were previously rolled back

-- ============================================================================
-- CREATE CUSTOM ENUM TYPES
-- ============================================================================

-- Create enum types (drop if exists first for idempotency)
DO $$
BEGIN
  DROP TYPE IF EXISTS message_role CASCADE;
EXCEPTION
  WHEN undefined_object THEN
    NULL;
END $$;

CREATE TYPE message_role AS ENUM (
  'user',
  'assistant',
  'system'
);

DO $$
BEGIN
  DROP TYPE IF EXISTS chat_session_status CASCADE;
EXCEPTION
  WHEN undefined_object THEN
    NULL;
END $$;

CREATE TYPE chat_session_status AS ENUM (
  'active',
  'archived',
  'abandoned'
);

-- ============================================================================
-- CREATE chat_sessions TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS chat_sessions (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) UNIQUE NOT NULL,
  status chat_session_status DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- ============================================================================
-- CREATE chat_messages TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS chat_messages (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) NOT NULL,
  role message_role NOT NULL,
  content TEXT NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  metadata JSONB DEFAULT '{}'::jsonb,

  -- Foreign key relationship to chat_sessions
  CONSTRAINT fk_chat_messages_session
    FOREIGN KEY (session_id)
    REFERENCES chat_sessions(session_id)
    ON DELETE CASCADE
);

-- ============================================================================
-- CREATE INDEXES for chat_sessions
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id
  ON chat_sessions(session_id);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_status
  ON chat_sessions(status);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_last_activity
  ON chat_sessions(last_activity DESC);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_status_last_activity
  ON chat_sessions(status, last_activity DESC);

-- ============================================================================
-- CREATE INDEXES for chat_messages
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id
  ON chat_messages(session_id);

CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp
  ON chat_messages(timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id_timestamp
  ON chat_messages(session_id, timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_chat_messages_role
  ON chat_messages(role);

CREATE INDEX IF NOT EXISTS idx_chat_messages_metadata
  ON chat_messages USING GIN(metadata);

-- ============================================================================
-- CREATE FUNCTION to update session last_activity
-- ============================================================================

CREATE OR REPLACE FUNCTION update_session_last_activity()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE chat_sessions
  SET last_activity = CURRENT_TIMESTAMP
  WHERE session_id = NEW.session_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- CREATE TRIGGER for automatic last_activity updates
-- ============================================================================

DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages;
CREATE TRIGGER update_chat_session_activity
  AFTER INSERT ON chat_messages
  FOR EACH ROW
  EXECUTE FUNCTION update_session_last_activity();

-- ============================================================================
-- ADD COMMENTS for documentation
-- ============================================================================

COMMENT ON TABLE chat_sessions IS 'Stores chat session metadata for N8N integration';
COMMENT ON TABLE chat_messages IS 'Stores individual chat messages with session linkage';
COMMENT ON COLUMN chat_sessions.session_id IS 'Unique identifier for the chat session (UUID)';
COMMENT ON COLUMN chat_sessions.status IS 'Current session status: active, archived, or abandoned';
COMMENT ON COLUMN chat_sessions.last_activity IS 'Timestamp of last message in session';
COMMENT ON COLUMN chat_messages.role IS 'Message sender: user, assistant, or system';
COMMENT ON COLUMN chat_messages.content IS 'Message text content';
COMMENT ON COLUMN chat_messages.metadata IS 'Additional message data (tokens, model, etc.)';

-- ============================================================================
-- SUCCESS NOTIFICATION
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE 'Chat tables created successfully!';
  RAISE NOTICE 'Created tables: chat_sessions, chat_messages';
  RAISE NOTICE 'Created types: message_role, chat_session_status';
  RAISE NOTICE 'Created indexes for session lookups and queries';
  RAISE NOTICE 'Created function: update_session_last_activity()';
  RAISE NOTICE 'Created trigger: update_chat_session_activity';
END $$;
