/**
 * Database Migration Runner
 *
 * This script runs SQL migrations against the Neon PostgreSQL database.
 * Usage: node scripts/run-migration.js
 */

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');
const fs = require('fs');
const path = require('path');

async function runMigration() {
  console.log('🔄 Starting database migration...\n');

  try {
    // Execute migration steps in order to handle dependencies
    const steps = [
      {
        name: 'Create submission_status enum',
        sql: `DO $$ BEGIN
          CREATE TYPE submission_status AS ENUM (
            'pending',
            'contacted',
            'qualified',
            'closed'
          );
        EXCEPTION
          WHEN duplicate_object THEN null;
        END $$;`
      },
      {
        name: 'Create contact_submissions table',
        sql: `CREATE TABLE IF NOT EXISTS contact_submissions (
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
        );`
      },
      {
        name: 'Create contact_submissions indexes',
        sql: `CREATE INDEX IF NOT EXISTS idx_contact_submissions_email
          ON contact_submissions(email);
        CREATE INDEX IF NOT EXISTS idx_contact_submissions_submitted_at
          ON contact_submissions(submitted_at DESC);
        CREATE INDEX IF NOT EXISTS idx_contact_submissions_status
          ON contact_submissions(status);`
      },
      {
        name: 'Create chat_sessions table',
        sql: `CREATE TABLE IF NOT EXISTS chat_sessions (
          id SERIAL PRIMARY KEY,
          session_id VARCHAR(255) UNIQUE NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );`
      },
      {
        name: 'Create chat_messages table',
        sql: `CREATE TABLE IF NOT EXISTS chat_messages (
          id SERIAL PRIMARY KEY,
          session_id VARCHAR(255) NOT NULL,
          role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
          content TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (session_id) REFERENCES chat_sessions(session_id) ON DELETE CASCADE
        );`
      },
      {
        name: 'Create chat tables indexes',
        sql: `CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id
          ON chat_sessions(session_id);
        CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id
          ON chat_messages(session_id);
        CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at
          ON chat_messages(created_at DESC);`
      },
      {
        name: 'Create update_updated_at_column function',
        sql: `CREATE OR REPLACE FUNCTION update_updated_at_column()
        RETURNS TRIGGER AS $$
        BEGIN
          NEW.updated_at = CURRENT_TIMESTAMP;
          RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;`
      },
      {
        name: 'Create triggers for updated_at',
        sql: `DROP TRIGGER IF EXISTS update_contact_submissions_updated_at ON contact_submissions;
        CREATE TRIGGER update_contact_submissions_updated_at
          BEFORE UPDATE ON contact_submissions
          FOR EACH ROW
          EXECUTE FUNCTION update_updated_at_column();

        DROP TRIGGER IF EXISTS update_chat_sessions_updated_at ON chat_sessions;
        CREATE TRIGGER update_chat_sessions_updated_at
          BEFORE UPDATE ON chat_sessions
          FOR EACH ROW
          EXECUTE FUNCTION update_updated_at_column();`
      },
      {
        name: 'Add table comments',
        sql: `COMMENT ON TABLE contact_submissions IS 'Stores employer contact form submissions';
        COMMENT ON TABLE chat_sessions IS 'Stores chat widget session information';
        COMMENT ON TABLE chat_messages IS 'Stores individual chat messages with session association';
        COMMENT ON COLUMN contact_submissions.status IS 'Status of the lead: pending, contacted, qualified, or closed';
        COMMENT ON COLUMN chat_messages.role IS 'Role of the message sender: user or assistant';
        COMMENT ON COLUMN chat_messages.session_id IS 'Foreign key reference to chat_sessions';`
      }
    ];

    console.log(`📊 Found ${steps.length} migration steps to execute\n`);

    // Execute each step
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];

      try {
        console.log(`⚡ Step ${i + 1}/${steps.length}: ${step.name}...`);

        // Execute the step
        await sql.query(step.sql);

        console.log(`✅ Step ${i + 1} completed successfully\n`);
      } catch (error) {
        // Check if it's an "already exists" or "does not exist" error (which is OK)
        if (error.message && (
          error.message.includes('already exists') ||
          error.message.includes('does not exist')
        )) {
          console.log(`⚠️  Step ${i + 1}: Object already exists or skipped (OK)\n`);
        } else {
          console.error(`❌ Step ${i + 1} failed:`, error.message);
          console.error('SQL:', step.sql.substring(0, 200));
          throw error;
        }
      }
    }

    console.log('\n✅ Migration completed successfully!\n');

    // Verify tables were created
    console.log('🔍 Verifying tables...\n');

    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('contact_submissions', 'chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;

    console.log(`✅ Found ${tables.rows.length} tables in database:`);
    tables.rows.forEach(row => {
      console.log(`   - ${row.table_name}`);
    });

    console.log('\n🎉 Database setup complete!\n');

  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run the migration
runMigration().then(() => {
  console.log('✨ Migration process finished');
  process.exit(0);
}).catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
