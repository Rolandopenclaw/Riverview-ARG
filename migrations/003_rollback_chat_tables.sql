-- Migration: Rollback chat_sessions and chat_messages tables
-- Date: 2026-02-09
-- Description: Removes chat tables that are no longer needed after switching to N8N CDN chat
-- This migration rolls back migrations 002 and 003

-- ============================================================================
-- DROP TRIGGERS
-- ============================================================================

DROP TRIGGER IF EXISTS update_chat_session_activity ON chat_messages;

-- ============================================================================
-- DROP FUNCTIONS
-- ============================================================================

DROP FUNCTION IF EXISTS update_session_last_activity();

-- ============================================================================
-- DROP INDEXES for chat_messages
-- ============================================================================

DROP INDEX IF EXISTS idx_chat_messages_metadata;
DROP INDEX IF EXISTS idx_chat_messages_role;
DROP INDEX IF EXISTS idx_chat_messages_timestamp;
DROP INDEX IF EXISTS idx_chat_messages_session_id;
DROP INDEX IF EXISTS idx_chat_messages_session_id_timestamp;

-- ============================================================================
-- DROP INDEXES for chat_sessions
-- ============================================================================

DROP INDEX IF EXISTS idx_chat_sessions_status_last_activity;
DROP INDEX IF EXISTS idx_chat_sessions_last_activity;
DROP INDEX IF EXISTS idx_chat_sessions_status;
DROP INDEX IF EXISTS idx_chat_sessions_session_id;

-- ============================================================================
-- DROP TABLES (in correct order due to foreign key constraints)
-- ============================================================================

DROP TABLE IF EXISTS chat_messages CASCADE;
DROP TABLE IF EXISTS chat_sessions CASCADE;

-- ============================================================================
-- DROP CUSTOM ENUM TYPES
-- ============================================================================

DROP TYPE IF EXISTS message_role;
DROP TYPE IF EXISTS chat_session_status;

-- ============================================================================
-- SUCCESS NOTIFICATION
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE 'Chat tables rollback completed successfully!';
    RAISE NOTICE 'Dropped tables: chat_messages, chat_sessions';
    RAISE NOTICE 'Dropped types: message_role, chat_session_status';
    RAISE NOTICE 'Dropped function: update_session_last_activity()';
    RAISE NOTICE 'Dropped trigger: update_chat_session_activity';
    RAISE NOTICE 'All chat-related database objects have been removed.';
END $$;
