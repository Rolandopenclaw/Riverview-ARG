# Database Schema Documentation

This document describes the PostgreSQL database schema for the Riverview Assets Recovery application.

## Overview

The database uses **PostgreSQL** with **Vercel Postgres** (@vercel/postgres) as the provider. The schema consists of three main tables:

1. **contact_submissions** - Employer contact form submissions
2. **chat_sessions** - Chat widget session tracking
3. **chat_messages** - Individual chat messages

## ER Diagram

```
┌─────────────────────────┐
│  contact_submissions    │
├─────────────────────────┤
│ id (PK)                 │
│ company_name            │
│ contact_name            │
│ email                   │
│ phone                   │
│ requirements            │
│ status (enum)           │
│ submitted_at            │
│ created_at              │
│ updated_at              │
└─────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│    chat_sessions        │<──────│    chat_messages        │
├─────────────────────────┤       ├─────────────────────────┤
│ id (PK)                 │       │ id (PK)                 │
│ session_id (UNIQUE)     │       │ session_id (FK)         │
│ visitor_name            │       │ role (enum)             │
│ visitor_email           │       │ content                 │
│ status (enum)           │       │ metadata (JSONB)        │
│ created_at              │       │ timestamp               │
│ last_activity           │       └─────────────────────────┘
│ updated_at              │
└─────────────────────────┘
```

## Table: contact_submissions

Stores employer contact form submissions from the website.

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-incrementing unique identifier |
| `company_name` | VARCHAR(255) | NOT NULL | Name of the company submitting |
| `contact_name` | VARCHAR(255) | NOT NULL | Name of the contact person |
| `email` | VARCHAR(255) | NOT NULL | Contact email address |
| `phone` | VARCHAR(50) | NULLABLE | Contact phone number (optional) |
| `requirements` | TEXT | NOT NULL | Project requirements/details |
| `status` | submission_status | DEFAULT 'pending' | Lead status (pending, contacted, qualified, closed) |
| `submitted_at` | TIMESTAMP | DEFAULT NOW() | When the form was submitted |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

### Enum: submission_status

```sql
CREATE TYPE submission_status AS ENUM (
  'pending',      -- Initial submission
  'contacted',    -- Team has reached out
  'qualified',    -- Lead qualified as potential client
  'closed'        -- Deal closed or lost
);
```

### Indexes

```sql
-- Fast lookup by email
CREATE INDEX idx_contact_submissions_email
  ON contact_submissions(email);

-- Chronological queries
CREATE INDEX idx_contact_submissions_submitted_at
  ON contact_submissions(submitted_at DESC);

-- Status filtering
CREATE INDEX idx_contact_submissions_status
  ON contact_submissions(status);
```

### Triggers

```sql
-- Auto-update updated_at on row modification
CREATE TRIGGER update_contact_submissions_updated_at
  BEFORE UPDATE ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

## Table: chat_sessions

Stores chat widget session information for tracking visitor conversations.

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-incrementing unique identifier |
| `session_id` | VARCHAR(255) | UNIQUE, NOT NULL | External session identifier (UUID) |
| `visitor_name` | VARCHAR(255) | NULLABLE | Optional visitor name |
| `visitor_email` | VARCHAR(255) | NULLABLE, CHECK constraint | Validated visitor email |
| `status` | chat_session_status | DEFAULT 'active' | Session status (active, closed, archived) |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Session creation timestamp |
| `last_activity` | TIMESTAMP | DEFAULT NOW() | Last message/activity timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

### Enum: chat_session_status

```sql
CREATE TYPE chat_session_status AS ENUM (
  'active',      -- Session is currently active
  'closed',      -- Visitor closed the chat
  'archived'     -- Session archived for storage
);
```

### Constraints

```sql
-- Session ID cannot be empty
CONSTRAINT session_id_not_empty CHECK (LENGTH(TRIM(session_id)) > 0)

-- Email format validation
CONSTRAINT email_format CHECK (
  visitor_email IS NULL OR
  visitor_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
)
```

### Indexes

```sql
-- Session lookup by external ID
CREATE INDEX idx_chat_sessions_session_id
  ON chat_sessions(session_id);

-- Query active sessions
CREATE INDEX idx_chat_sessions_status
  ON chat_sessions(status);

-- Recent activity queries
CREATE INDEX idx_chat_sessions_last_activity
  ON chat_sessions(last_activity DESC);

-- Composite index for active sessions ordered by activity
CREATE INDEX idx_chat_sessions_status_last_activity
  ON chat_sessions(status, last_activity DESC);
```

## Table: chat_messages

Stores individual chat messages associated with a session.

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-incrementing unique identifier |
| `session_id` | INTEGER | FOREIGN KEY, NOT NULL | References chat_sessions(id) |
| `role` | message_role | NOT NULL | Message sender (user, assistant, system) |
| `content` | TEXT | NOT NULL, CHECK | Message text (max 10,000 chars) |
| `metadata` | JSONB | DEFAULT '{}' | Optional metadata (sentiment, etc.) |
| `timestamp` | TIMESTAMP | DEFAULT NOW() | Message creation timestamp |

### Enum: message_role

```sql
CREATE TYPE message_role AS ENUM (
  'user',        -- Message from visitor
  'assistant',   -- Message from AI/chatbot
  'system'       -- System notification
);
```

### Constraints

```sql
-- Content cannot be empty
CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0)

-- Maximum content length
CONSTRAINT content_max_length CHECK (LENGTH(content) <= 10000)
```

### Indexes

```sql
-- Fetch messages by session (most common query)
CREATE INDEX idx_chat_messages_session_id
  ON chat_messages(session_id, timestamp ASC);

-- Timestamp queries for analytics
CREATE INDEX idx_chat_messages_timestamp
  ON chat_messages(timestamp DESC);

-- Role-based queries
CREATE INDEX idx_chat_messages_role
  ON chat_messages(role);

-- JSONB metadata queries (GIN index for advanced filtering)
CREATE INDEX idx_chat_messages_metadata
  ON chat_messages USING GIN (metadata);
```

### Foreign Key Relationship

```sql
-- Cascade delete: removing a session removes all its messages
FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE
```

## Triggers

### Auto-Update Session Activity

Updates `chat_sessions.last_activity` whenever a new message is added:

```sql
CREATE OR REPLACE FUNCTION update_session_last_activity()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE chat_sessions
  SET last_activity = CURRENT_TIMESTAMP
  WHERE id = NEW.session_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_chat_session_activity
  AFTER INSERT ON chat_messages
  FOR EACH ROW
  EXECUTE FUNCTION update_session_last_activity();
```

### Auto-Update Timestamps

Updates `updated_at` column on row modification:

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

Applied to:
- `contact_submissions`
- `chat_sessions`

## Database Functions

The application provides utility functions in `src/lib/db.ts`:

### Connection Management

```typescript
import { sql, checkDatabaseConnection } from '@/lib/db';

// Check database health
const isHealthy = await checkDatabaseConnection();

// Execute raw query
const result = await sql`SELECT * FROM contact_submissions`;
```

### Type-Safe Query Builders

```typescript
import { db } from '@/lib/db';

// Contact submissions
await db.contactSubmissions.insert({
  company_name: 'Acme Corp',
  contact_name: 'John Doe',
  email: 'john@acme.com',
  requirements: 'Need help with surplus funds'
});

// Chat sessions
await db.chatSessions.createSession('session-123', {
  visitor_name: 'John Doe',
  visitor_email: 'john@example.com'
});

// Chat messages
await db.chatMessages.addMessage({
  session_id: 1,
  role: 'user',
  content: 'Hello, I need help'
});
```

## Migration Files

Database schema changes are managed through migration files in `/migrations`:

1. **001_create_tables.sql** - Initial schema (contact_submissions, basic chat tables)
2. **002_create_chat_tables.sql** - Enhanced chat tables with visitor info
3. **003_enhance_chat_tables.sql** - Additional indexes and metadata

### Running Migrations

```bash
# Using psql
psql $DATABASE_URL -f migrations/001_create_tables.sql
psql $DATABASE_URL -f migrations/002_create_chat_tables.sql
psql $DATABASE_URL -f migrations/003_enhance_chat_tables.sql

# Or run all at once
psql $DATABASE_URL -f migrations/*.sql
```

## Performance Considerations

### Connection Pooling

Use the pooled connection string for better performance:

```bash
# Pooled (recommended for production)
DATABASE_URL="postgresql://user:pass@host-pooler.region.aws.neon.tech/db?sslmode=require"

# Non-pooled (for migrations/admin)
DATABASE_URL_UNPOOLED="postgresql://user:pass@host.region.aws.neon.tech/db?sslmode=require"
```

### Index Strategy

- **Email lookups** - Indexed for fast contact searches
- **Timestamp queries** - Descending indexes for chronological sorting
- **Status filtering** - Indexed for workflow queries
- **JSONB metadata** - GIN index for advanced filtering on chat messages
- **Composite indexes** - Optimize common multi-column queries

### Query Optimization

```sql
-- Good: Uses index
SELECT * FROM contact_submissions
WHERE email = 'user@example.com';

-- Good: Uses composite index
SELECT * FROM chat_sessions
WHERE status = 'active'
ORDER BY last_activity DESC;

-- Avoid: Sequential scan on large text
SELECT * FROM contact_submissions
WHERE requirements LIKE '%keyword%';
-- Consider adding full-text search if needed
```

## Backup & Recovery

### Neon Backup

Neon automatically backs up your database. To restore:

1. Go to Neon Console
2. Select your project
3. Click "Branches"
4. Create a new branch from a timestamp

### Manual Backup

```bash
# Dump entire database
pg_dump $DATABASE_URL > backup.sql

# Restore from backup
psql $DATABASE_URL < backup.sql

# Dump specific table
pg_dump $DATABASE_URL -t contact_submissions > contacts_backup.sql
```

## Security Notes

1. **SSL Required**: All connections use `sslmode=require`
2. **Input Validation**: Email addresses validated with regex constraints
3. **SQL Injection**: Use parameterized queries (sql template literal)
4. **Foreign Keys**: Cascade deletes prevent orphaned records
5. **Row-Level Security**: Consider adding for multi-tenant scenarios

## Future Enhancements

Potential schema improvements:

- Add `contact_submissions.source` to track lead source
- Add `chat_messages.sentiment` for AI sentiment analysis
- Implement full-text search on `requirements` and `content`
- Add `contact_submissions.assigned_to` for lead assignment
- Create materialized views for analytics dashboards
