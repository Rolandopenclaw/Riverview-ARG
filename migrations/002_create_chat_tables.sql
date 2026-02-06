-- Migration: Create chat_sessions and chat_messages tables
-- Date: 2026-02-05
-- Description: Creates tables for storing chat widget sessions and message history for n8n integration

-- ============================================================================
-- TABLE 1: chat_sessions
-- ============================================================================

-- Drop tables if exists (for clean migration rollback)
-- Uncomment the lines below if you need to reset the tables
-- DROP TABLE IF EXISTS chat_messages CASCADE;
-- DROP TABLE IF EXISTS chat_sessions CASCADE;

-- Create custom enum type for session status
DO $$ BEGIN
    CREATE TYPE chat_session_status AS ENUM (
        'active',
        'closed',
        'archived'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create chat_sessions table
CREATE TABLE IF NOT EXISTS chat_sessions (
    -- Primary key
    id SERIAL PRIMARY KEY,

    -- Session identifier (UUID for external reference)
    session_id VARCHAR(255) NOT NULL UNIQUE,

    -- Session metadata
    visitor_name VARCHAR(255),
    visitor_email VARCHAR(255),
    status chat_session_status DEFAULT 'active',

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Constraints
    CONSTRAINT session_id_not_empty CHECK (LENGTH(TRIM(session_id)) > 0),
    CONSTRAINT email_format CHECK (
        visitor_email IS NULL OR
        visitor_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    )
);

-- Add comments for documentation
COMMENT ON TABLE chat_sessions IS 'Stores chat widget session data for visitor interactions';
COMMENT ON COLUMN chat_sessions.id IS 'Unique identifier for each session record';
COMMENT ON COLUMN chat_sessions.session_id IS 'UUID or unique identifier for external reference (n8n integration)';
COMMENT ON COLUMN chat_sessions.visitor_name IS 'Optional name provided by visitor';
COMMENT ON COLUMN chat_sessions.visitor_email IS 'Optional email provided by visitor (validated format)';
COMMENT ON COLUMN chat_sessions.status IS 'Current status: active, closed, or archived';
COMMENT ON COLUMN chat_sessions.created_at IS 'Session creation timestamp';
COMMENT ON COLUMN chat_sessions.last_activity IS 'Timestamp of last message or activity in session';

-- ============================================================================
-- TABLE 2: chat_messages
-- ============================================================================

-- Create custom enum type for message role
DO $$ BEGIN
    CREATE TYPE message_role AS ENUM (
        'user',
        'assistant',
        'system'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create chat_messages table
CREATE TABLE IF NOT EXISTS chat_messages (
    -- Primary key
    id SERIAL PRIMARY KEY,

    -- Foreign key relationship
    session_id INTEGER NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,

    -- Message content
    role message_role NOT NULL,
    content TEXT NOT NULL,

    -- Optional metadata
    metadata JSONB DEFAULT '{}',

    -- Timestamps
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Constraints
    CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0),
    CONSTRAINT content_max_length CHECK (LENGTH(content) <= 10000)
);

-- Add comments for documentation
COMMENT ON TABLE chat_messages IS 'Stores individual messages within chat sessions';
COMMENT ON COLUMN chat_messages.id IS 'Unique identifier for each message';
COMMENT ON COLUMN chat_messages.session_id IS 'Foreign key reference to chat_sessions';
COMMENT ON COLUMN chat_messages.role IS 'Message sender: user, assistant, or system';
COMMENT ON COLUMN chat_messages.content IS 'Message text content (max 10,000 characters)';
COMMENT ON COLUMN chat_messages.metadata IS 'Optional JSON metadata for extra info (sentiment, etc.)';
COMMENT ON COLUMN chat_messages.timestamp IS 'Message creation timestamp';

-- ============================================================================
-- INDEXES for chat_sessions
-- ============================================================================

-- Index for looking up sessions by session_id (common query)
CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id
    ON chat_sessions(session_id);

-- Index for querying active sessions
CREATE INDEX IF NOT EXISTS idx_chat_sessions_status
    ON chat_sessions(status);

-- Index for querying recent activity
CREATE INDEX IF NOT EXISTS idx_chat_sessions_last_activity
    ON chat_sessions(last_activity DESC);

-- Composite index for active sessions ordered by activity
CREATE INDEX IF NOT EXISTS idx_chat_sessions_status_last_activity
    ON chat_sessions(status, last_activity DESC);

-- ============================================================================
-- INDEXES for chat_messages
-- ============================================================================

-- Index for fetching messages by session_id (most common query)
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id
    ON chat_messages(session_id, timestamp ASC);

-- Index for timestamp queries (analytics, history)
CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp
    ON chat_messages(timestamp DESC);

-- Index for role-based queries (if needed for analytics)
CREATE INDEX IF NOT EXISTS idx_chat_messages_role
    ON chat_messages(role);

-- GIN index for metadata JSONB queries (advanced filtering)
CREATE INDEX IF NOT EXISTS idx_chat_messages_metadata
    ON chat_messages USING GIN (metadata);

-- ============================================================================
-- TRIGGERS for automatic timestamp updates
-- ============================================================================

-- Update last_activity timestamp when a message is added
CREATE OR REPLACE FUNCTION update_session_last_activity()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE chat_sessions
    SET last_activity = CURRENT_TIMESTAMP
    WHERE id = NEW.session_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to call the function after each message insert
DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages;
CREATE TRIGGER update_chat_session_activity
    AFTER INSERT ON chat_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_session_last_activity();

-- ============================================================================
-- SUCCESS NOTIFICATION
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE 'Chat tables created successfully!';
    RAISE NOTICE 'Tables: chat_sessions, chat_messages';
    RAISE NOTICE 'chat_sessions indexes: session_id, status, last_activity, status+last_activity';
    RAISE NOTICE 'chat_messages indexes: session_id+timestamp, timestamp, role, metadata(GIN)';
    RAISE NOTICE 'Triggers: Auto-update last_activity on new message';
    RAISE NOTICE 'Foreign key: chat_messages.session_id -> chat_sessions.id (CASCADE DELETE)';
END $$;
