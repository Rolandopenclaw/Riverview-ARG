# Database Schema Documentation

This document describes the PostgreSQL database schema for the Riverview Assets Recovery application.

## Overview

The database uses **PostgreSQL** with **Vercel Postgres** (@vercel/postgres) as the provider. The schema consists of one main table:

1. **contact_submissions** - Employer contact form submissions

**Note:** Chat sessions and messages tables were removed in February 2026 when the chat system was migrated to direct N8N CDN integration (no database storage required).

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

## Chat System Migration (February 2026)

**IMPORTANT:** The chat_sessions and chat_messages tables were dropped in favor of direct N8N CDN integration.

### Old Architecture (Removed):
- **chat_sessions** table - Stored chat session data in PostgreSQL
- **chat_messages** table - Stored individual messages in PostgreSQL
- /api/chat endpoint - Server-side proxy to N8N
- ChatWidget.tsx component - Custom React implementation

### New Architecture (Current):
- **RiverviewChatWidget.tsx** - Direct N8N Chat CDN integration
- **No database storage** - N8N CDN manages sessions via localStorage
- **No server-side proxy** - Browser connects directly to N8N webhook
- **Simpler, faster, more reliable** - Fewer moving parts

### Removed Schema Elements:

The following database objects were dropped:
- Table: `chat_sessions` (with indexes and triggers)
- Table: `chat_messages` (with indexes and foreign keys)
- Type: `chat_session_status` enum
- Type: `message_role` enum
- Function: `update_session_last_activity()`
- Trigger: `update_chat_session_activity`

Reference: Features #58-#59 (Drop chat_sessions and chat_messages tables)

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
```

## Migration Files

Database schema changes are managed through migration files in `/migrations`:

1. **001_create_tables.sql** - Initial schema (contact_submissions table)

**Note:** Chat table migrations (002_create_chat_tables.sql, 003_enhance_chat_tables.sql) are obsolete and were removed when the chat system was migrated to N8N CDN integration.

### Running Migrations

```bash
# Using psql
psql $DATABASE_URL -f migrations/001_create_tables.sql

# Note: Chat migrations (002, 003) are obsolete and should not be run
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

### Query Optimization

```sql
-- Good: Uses index
SELECT * FROM contact_submissions
WHERE email = 'user@example.com';

-- Good: Uses status index
SELECT * FROM contact_submissions
WHERE status = 'pending'
ORDER BY submitted_at DESC;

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
- Implement full-text search on `requirements`
- Add `contact_submissions.assigned_to` for lead assignment
- Create materialized views for analytics dashboards
