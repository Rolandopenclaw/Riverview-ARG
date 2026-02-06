# Database Setup Guide

## Overview

This project uses **Neon PostgreSQL** (via Vercel Postgres) as the database backend. The database stores:
- Contact form submissions
- Chat widget sessions and messages
- Application data for surplus funds recovery

## Database Connection

### Environment Variables

The database connection is configured via environment variables in `.env.local`:

```bash
# Primary connection (with connection pooling)
DATABASE_URL="postgresql://user:password@host-pooler.region.aws.neon.tech/database?sslmode=require"

# Individual parameters
PGHOST="your-host-pooler.region.aws.neon.tech"
PGUSER="your-username"
PGDATABASE="your-database"
PGPASSWORD="your-password"

# Vercel Postgres format
POSTGRES_URL="postgresql://user:password@host-pooler.region.aws.neon.tech/database?sslmode=require"
POSTGRES_USER="your-username"
POSTGRES_HOST="your-host-pooler.region.aws.neon.tech"
POSTGRES_PASSWORD="your-password"
POSTGRES_DATABASE="your-database"
```

### Database Utility

The database connection is managed by `src/lib/db.ts`:

```typescript
import { sql } from '@/lib/db';

// Health check
const isHealthy = await checkDatabaseConnection();

// Query contact submissions
const result = await sql`SELECT * FROM contact_submissions`;

// Using helper functions
const submissions = await db.contactSubmissions.getAll({ status: 'pending', limit: 50 });
```

## Database Schema

### Tables

#### 1. `contact_submissions`

Stores employer contact form submissions.

```sql
CREATE TABLE contact_submissions (
  id SERIAL PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  requirements TEXT NOT NULL,
  status submission_status DEFAULT 'pending',
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Status Values:**
- `pending` - New submission, not yet contacted
- `contacted` - Team has reached out to the lead
- `qualified` - Lead qualifies for services
- `closed` - Lead converted or closed

**Indexes:**
- `idx_contact_submissions_email` - For email lookups
- `idx_contact_submissions_submitted_at` - For time-based queries
- `idx_contact_submissions_status` - For status filtering

#### 2. `chat_sessions`

Stores chat widget session information.

```sql
CREATE TABLE chat_sessions (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. `chat_messages`

Stores individual chat messages linked to sessions.

```sql
CREATE TABLE chat_messages (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (session_id) REFERENCES chat_sessions(session_id) ON DELETE CASCADE
);
```

**Role Values:**
- `user` - Message from the website visitor
- `assistant` - Message from the AI bot

## Migration Scripts

### Running Migrations

```bash
# Run all migrations
node scripts/run-migration.js
```

### Testing Database Connection

```bash
# Test connection and CRUD operations
node scripts/test-db-connection.js
```

## Database Helper Functions

### Contact Submissions

```typescript
import { db } from '@/lib/db';

// Insert a new submission
const result = await db.contactSubmissions.insert({
  company_name: 'Acme Corp',
  contact_name: 'John Doe',
  email: 'john@acmecorp.com',
  phone: '555-1234',
  requirements: 'We need surplus fund recovery services',
  status: 'pending'
});

// Get all submissions with filters
const submissions = await db.contactSubmissions.getAll({
  status: 'pending',
  limit: 50,
  offset: 0
});

// Get submission by ID
const submission = await db.contactSubmissions.getById(1);

// Update submission status
const updated = await db.contactSubmissions.updateStatus(1, 'contacted');

// Delete submission
await db.contactSubmissions.delete(1);
```

### Raw SQL Queries

```typescript
import { sql } from '@/lib/db';

// Simple query
const result = await sql`SELECT * FROM contact_submissions WHERE email = ${email}`;

// Complex query with joins
const result = await sql`
  SELECT
    cs.*,
    COUNT(cm.id) as message_count
  FROM contact_submissions cs
  LEFT JOIN chat_messages cm ON cm.session_id = cs.session_id
  WHERE cs.status = 'pending'
  GROUP BY cs.id
  ORDER BY cs.submitted_at DESC
  LIMIT 50
`;
```

## API Endpoints

### POST /api/contact

Submit a contact form.

**Request:**
```json
{
  "companyName": "Acme Corp",
  "contactName": "John Doe",
  "email": "john@acmecorp.com",
  "phone": "555-1234",
  "requirements": "We need surplus fund recovery services"
}
```

**Response (201):**
```json
{
  "success": true,
  "id": 1,
  "message": "Contact form submitted successfully"
}
```

### GET /api/admin/contact

Retrieve contact submissions (admin only).

**Headers:**
```
Authorization: Bearer YOUR_ADMIN_API_KEY
```

**Query Parameters:**
- `status` - Filter by status (optional)
- `limit` - Max results (default: 50, max: 100)
- `offset` - Pagination offset (default: 0)

**Response (200):**
```json
{
  "submissions": [
    {
      "id": 1,
      "company_name": "Acme Corp",
      "contact_name": "John Doe",
      "email": "john@acmecorp.com",
      "phone": "555-1234",
      "requirements": "We need surplus fund recovery services",
      "status": "pending",
      "submitted_at": "2026-02-05T14:30:00Z"
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0
}
```

## Performance Optimization

### Connection Pooling

Neon provides connection pooling via `pgbouncer`. Use the pooled connection string for most operations:

```bash
# Use this for most queries
DATABASE_URL="postgresql://...@host-pooler.region.aws.neon.tech/..."

# Use this only for transactions that need session consistency
DATABASE_URL_UNPOOLED="postgresql://...@host.region.aws.neon.tech/..."
```

### Query Optimization

1. **Use indexes** - All frequently queried columns are indexed
2. **Limit results** - Always use `LIMIT` for list queries
3. **Select specific columns** - Avoid `SELECT *` when possible
4. **Use parameterized queries** - Prevent SQL injection (automatic with `@vercel/postgres`)

### Backup Strategy

Neon automatically handles:
- Daily backups (retained for 7 days)
- Point-in-time recovery (up to 7 days)
- Database replication (high availability)

## Troubleshooting

### Connection Issues

**Problem:** Cannot connect to database

**Solutions:**
1. Verify `.env.local` exists in project root
2. Check `DATABASE_URL` is correctly formatted
3. Ensure SSL mode is enabled (`sslmode=require`)
4. Verify Neon database is active (not paused)
5. Check network connectivity

### Query Errors

**Problem:** Query returns empty results

**Solutions:**
1. Check table exists: `SELECT * FROM information_schema.tables`
2. Verify data was inserted: `SELECT COUNT(*) FROM contact_submissions`
3. Check query syntax: Use SQL logging
4. Validate filters match actual data

### Performance Issues

**Problem:** Queries are slow

**Solutions:**
1. Check indexes exist: `\d contact_submissions`
2. Use `EXPLAIN ANALYZE` to analyze query plan
3. Add missing indexes on frequently queried columns
4. Use connection pooling for high-traffic scenarios
5. Consider caching frequently accessed data

## Security Best Practices

1. **Never commit `.env.local`** - Contains sensitive credentials
2. **Use parameterized queries** - Automatic with `@vercel/postgres`
3. **Validate input** - Server-side validation before database insert
4. **Use SSL** - Always connect with `sslmode=require`
5. **Limit privileges** - Database user should only have necessary permissions
6. **Rotate credentials** - Change passwords periodically
7. **Monitor access** - Track unusual query patterns

## Maintenance

### Regular Tasks

```bash
# Check database size
SELECT pg_size_pretty(pg_database_size('neondb'));

# Check table sizes
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

# Vacuum and analyze
VACUUM ANALYZE contact_submissions;
```

### Monitoring

Monitor these metrics:
- Connection count
- Query latency
- Database size
- Index usage
- Slow queries

## Additional Resources

- [Neon Documentation](https://neon.tech/docs)
- [Vercel Postgres Guide](https://vercel.com/docs/storage/vercel-postgres)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [@vercel/postgres API](https://vercel.com/docs/storage/vercel-postgres/sdk)

## Support

For database-related issues:
1. Check the Neon dashboard for database status
2. Review server logs for error messages
3. Test connection with `node scripts/test-db-connection.js`
4. Contact Neon support at https://neon.tech/support

---

**Last Updated:** February 5, 2026
**Feature:** #1 - Configure PostgreSQL Database Connection
**Status:** ✅ Complete and Verified
