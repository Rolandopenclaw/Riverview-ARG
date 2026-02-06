# Setup Guide - Riverview Assets Recovery

This guide covers setting up the Riverview Assets Recovery website for local development and production deployment.

## Prerequisites

- **Node.js** 18+ installed
- **npm** or **pnpm** package manager
- **PostgreSQL** database (Neon/Vercel Postgres recommended)
- **N8N** webhook URL (for chat widget functionality)

## Quick Start

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd riverview-assets-recovery
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and configure your settings:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual values (see [Environment Variables](#environment-variables) below).

### 3. Set Up Database

The database schema is automatically created on first run. However, you can manually run migrations:

```bash
# Connect to your PostgreSQL database
psql $DATABASE_URL

# Run the migration files in order:
# 1. migrations/001_create_tables.sql
# 2. migrations/002_create_chat_tables.sql
# 3. migrations/003_enhance_chat_tables.sql
```

Or use the Vercel Postgres dashboard to run the migrations.

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
npm start
```

## Environment Variables

### Database Configuration (Required)

```bash
# Primary connection string (with connection pooling)
DATABASE_URL="postgresql://user:password@host-pooler.region.aws.neon.tech/database?sslmode=require"

# Alternative formats
POSTGRES_URL="postgresql://user:password@host-pooler.region.aws.neon.tech/database?sslmode=require"
POSTGRES_USER="your-username"
POSTGRES_PASSWORD="your-password"
POSTGRES_HOST="your-host-pooler.region.aws.neon.tech"
POSTGRES_DATABASE="your-database"
```

### N8N Chat Widget Configuration

```bash
# N8N webhook URL for chat functionality
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://n8n.lowcodedesigners.com/webhook/your-webhook-id/chat

# Enable/disable chat widget
NEXT_PUBLIC_ENABLE_N8N_CHAT=true
```

### Analytics & Monitoring

```bash
# Google Analytics 4 (Optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Microsoft Clarity (Optional)
NEXT_PUBLIC_CLARITY_PROJECT_ID=your-clarity-project-id

# Sentry Error Tracking (Optional)
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
SENTRY_AUTH_TOKEN=your-sentry-auth-token
```

### Multi-State Configuration

```bash
# Main domain without subdomain
NEXT_PUBLIC_MAIN_DOMAIN=riverviewassetsrecoverygroup.com

# Enable state-based subdomains
NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING=true

# Supported state subdomains (format: statecode:subdomain)
NEXT_PUBLIC_SUPPORTED_STATES=fl:florida,tx:texas,ga:georgia,al:alabama
```

## Database Setup

### Option 1: Neon (Recommended)

1. Create a free account at [Neon](https://console.neon.tech/)
2. Create a new project
3. Copy the connection string
4. Add to `.env.local` as `DATABASE_URL`

### Option 2: Vercel Postgres

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel link`
3. Create Postgres database: `vercel postgres create`
4. Connection details are automatically configured

### Database Schema

The application uses three main tables:

1. **contact_submissions** - Employer contact form submissions
2. **chat_sessions** - Chat widget session tracking
3. **chat_messages** - Individual chat messages

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for detailed schema documentation.

## N8N Webhook Configuration

The chat widget integrates with N8N for AI-powered responses.

### Setting Up N8N

1. Create an N8N account at [n8n.io](https://n8n.io)
2. Create a new workflow with a **Webhook** trigger
3. Configure the webhook:
   - **Method**: POST
   - **Path**: `/chat`
   - **Authentication**: (Optional) Basic Auth or Header Auth
4. Add AI nodes (OpenAI, Anthropic, etc.) to process messages
5. Set the webhook URL in your `.env.local`

### Webhook Request Format

```json
{
  "message": "User's message here",
  "session_id": "unique-session-id",
  "visitor_name": "Optional name",
  "visitor_email": "Optional email",
  "timestamp": "2026-02-05T12:00:00Z"
}
```

### Webhook Response Format

The webhook should return JSON (or JSONL for streaming):

```json
{
  "message": "AI response here"
}
```

Or for streaming:

```
{"message": "Hello"}
{"message": " there"}
{"message": "!"}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on push to main branch

```bash
vercel --prod
```

### Manual Deployment

```bash
npm run build
# Upload .next/ directory and public/ files to your hosting provider
```

## Troubleshooting

### Database Connection Issues

**Error**: `connection refused` or `password authentication failed`

**Solution**:
- Verify `DATABASE_URL` is correct
- Check SSL mode: add `?sslmode=require`
- Ensure database allows connections from your IP

### Chat Widget Not Working

**Error**: Chat opens but doesn't respond

**Solution**:
- Check `NEXT_PUBLIC_N8N_WEBHOOK_URL` is set
- Verify N8N webhook is active
- Check browser console for errors
- Test webhook manually with curl:

```bash
curl -X POST $NEXT_PUBLIC_N8N_WEBHOOK_URL \
  -H "Content-Type: application/json" \
  -d '{"message":"test","session_id":"test"}'
```

### Build Errors

**Error**: TypeScript or module resolution errors

**Solution**:
- Clear cache: `rm -rf .next node_modules`
- Reinstall: `npm install`
- Check Node.js version: `node --version` (should be 18+)

## Next Steps

- Read [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for database details
- Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API endpoints
- Read [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for component customization

## Support

For issues or questions:
- Check existing documentation in `/docs`
- Review progress notes in `claude-progress.txt`
- Check database migrations in `/migrations`
