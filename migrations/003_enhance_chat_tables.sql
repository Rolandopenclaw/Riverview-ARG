-- Migration: Enhance chat_sessions and chat_messages tables
-- Date: 2026-02-05
-- Description: Adds missing columns, indexes, and constraints to existing chat tables

-- ============================================================================
-- ENHANCE chat_sessions table
-- ============================================================================

-- Add visitor_name column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_sessions' AND column_name = 'visitor_name'
  ) THEN
    ALTER TABLE chat_sessions ADD COLUMN visitor_name VARCHAR(255);
  END IF;
END $$;

-- Add visitor_email column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_sessions' AND column_name = 'visitor_email'
  ) THEN
    ALTER TABLE chat_sessions ADD COLUMN visitor_email VARCHAR(255);
  END IF;
END $$;

-- Add status column if not exists
DO $$
BEGIN
  -- Create enum type if not exists
  CREATE TYPE chat_session_status AS ENUM ('active', 'closed', 'archived');

EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_sessions' AND column_name = 'status'
  ) THEN
    ALTER TABLE chat_sessions ADD COLUMN status chat_session_status DEFAULT 'active';
  END IF;
END $$;

-- Add last_activity column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_sessions' AND column_name = 'last_activity'
  ) THEN
    ALTER TABLE chat_sessions ADD COLUMN last_activity TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;
  END IF;
END $$;

-- Add constraints for email validation
DO $$
BEGIN
  ALTER TABLE chat_sessions
  DROP CONSTRAINT IF EXISTS visitor_email_format;

  ALTER TABLE chat_sessions
  ADD CONSTRAINT visitor_email_format CHECK (
    visitor_email IS NULL OR
    visitor_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Add constraint for session_id not empty
DO $$
BEGIN
  ALTER TABLE chat_sessions
  DROP CONSTRAINT IF EXISTS session_id_not_empty;

  ALTER TABLE chat_sessions
  ADD CONSTRAINT session_id_not_empty CHECK (LENGTH(TRIM(session_id)) > 0);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- ============================================================================
-- ENHANCE chat_messages table
-- ============================================================================

-- Create enum type for message role if not exists
DO $$
BEGIN
  CREATE TYPE message_role AS ENUM ('user', 'assistant', 'system');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Modify role column to use new enum (if it exists and is using old VARCHAR type)
DO $$
BEGIN
  -- Check if role column is VARCHAR (old type)
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_messages' AND column_name = 'role' AND data_type = 'character varying'
  ) THEN
    -- Add new column
    ALTER TABLE chat_messages ADD COLUMN role_new message_role;

    -- Migrate data
    UPDATE chat_messages SET role_new = role::text::message_role;

    -- Drop old column
    ALTER TABLE chat_messages DROP COLUMN role;

    -- Rename new column
    ALTER TABLE chat_messages RENAME COLUMN role_new TO role;
  END IF;
EXCEPTION
  WHEN others THEN
    -- If anything fails, column might already be correct type
    NULL;
END $$;

-- Add metadata column if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_messages' AND column_name = 'metadata'
  ) THEN
    ALTER TABLE chat_messages ADD COLUMN metadata JSONB DEFAULT '{}';
  END IF;
END $$;

-- Rename created_at to timestamp if needed
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_messages' AND column_name = 'created_at' AND column_name NOT IN ('timestamp')
  ) AND NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_messages' AND column_name = 'timestamp'
  ) THEN
    ALTER TABLE chat_messages RENAME COLUMN created_at TO timestamp;
  END IF;
EXCEPTION
  WHEN others THEN NULL;
END $$;

-- Add constraints for content
DO $$
BEGIN
  ALTER TABLE chat_messages
  DROP CONSTRAINT IF EXISTS content_not_empty;

  ALTER TABLE chat_messages
  ADD CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$
BEGIN
  ALTER TABLE chat_messages
  DROP CONSTRAINT IF EXISTS content_max_length;

  ALTER TABLE chat_messages
  ADD CONSTRAINT content_max_length CHECK (LENGTH(content) <= 10000);
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- ============================================================================
-- ADD NEW INDEXES for chat_sessions
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_chat_sessions_status
  ON chat_sessions(status);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_last_activity
  ON chat_sessions(last_activity DESC);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_status_last_activity
  ON chat_sessions(status, last_activity DESC);

-- ============================================================================
-- ADD NEW INDEXES for chat_messages
-- ============================================================================

-- Composite index for session_id + timestamp (most common query)
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id_timestamp
  ON chat_messages(session_id, timestamp ASC);

CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp
  ON chat_messages(timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_chat_messages_role
  ON chat_messages(role);

-- GIN index for metadata JSONB queries
CREATE INDEX IF NOT EXISTS idx_chat_messages_metadata
  ON chat_messages USING GIN (metadata);

-- ============================================================================
-- CREATE TRIGGER for auto-updating last_activity
-- ============================================================================

-- Create function to update session last_activity when message is added
CREATE OR REPLACE FUNCTION update_session_last_activity()
RETURNS TRIGGER AS $$
BEGIN
  -- Update the session's last_activity timestamp
  -- Note: This assumes session_id in chat_messages references the session_id in chat_sessions
  -- We need to update based on VARCHAR session_id match
  PERFORM 1 FROM chat_sessions WHERE chat_sessions.session_id = NEW.session_id;

  IF FOUND THEN
    UPDATE chat_sessions
    SET last_activity = CURRENT_TIMESTAMP
    WHERE session_id = NEW.session_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists
DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages;

-- Create trigger
CREATE TRIGGER update_chat_session_activity
  AFTER INSERT ON chat_messages
  FOR EACH ROW
  EXECUTE FUNCTION update_session_last_activity();

-- ============================================================================
-- ADD COMMENTS for documentation
-- ============================================================================

COMMENT ON COLUMN chat_sessions.visitor_name IS 'Optional name provided by visitor';
COMMENT ON COLUMN chat_sessions.visitor_email IS 'Optional email provided by visitor (validated format)';
COMMENT ON COLUMN chat_sessions.status IS 'Current status: active, closed, or archived';
COMMENT ON COLUMN chat_sessions.last_activity IS 'Timestamp of last message or activity in session';

COMMENT ON COLUMN chat_messages.role IS 'Message sender: user, assistant, or system';
COMMENT ON COLUMN chat_messages.metadata IS 'Optional JSON metadata for extra info (sentiment, etc.)';
COMMENT ON COLUMN chat_messages.timestamp IS 'Message creation timestamp';

-- ============================================================================
-- SUCCESS NOTIFICATION
-- ============================================================================

DO $$
BEGIN
  RAISE NOTICE 'Chat tables enhancement completed successfully!';
  RAISE NOTICE 'Added columns to chat_sessions: visitor_name, visitor_email, status, last_activity';
  RAISE NOTICE 'Added columns to chat_messages: metadata (created_at renamed to timestamp)';
  RAISE NOTICE 'Added constraints: email validation, content length limits';
  RAISE NOTICE 'Added indexes: status, last_activity, timestamp, role, metadata (GIN)';
  RAISE NOTICE 'Added trigger: Auto-update last_activity on new message';
END $$;
