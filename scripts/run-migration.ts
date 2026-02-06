/**
 * Migration Runner Script
 *
 * This script runs database migrations using the @vercel/postgres client.
 * It reads SQL files from the migrations/ directory and executes them.
 *
 * Usage:
 *   tsx scripts/run-migration.ts
 *   or
 *   npx tsx scripts/run-migration.ts
 */

import { config } from 'dotenv';
import { sql } from '@vercel/postgres';
import { readFileSync } from 'fs';
import { join } from 'path';

// Load environment variables from .env.local
config({ path: '.env.local' });

const MIGRATION_FILE = 'migrations/001_create_contact_submissions.sql';

async function runMigration() {
  console.log('🔄 Starting database migration...\n');

  try {
    // Test database connection
    console.log('1️⃣ Testing database connection...');
    const healthCheck = await sql`SELECT 1 as health_check`;
    console.log('   ✅ Database connection successful!\n');

    // Read migration file
    console.log('2️⃣ Reading migration file...');
    const migrationPath = join(process.cwd(), MIGRATION_FILE);
    const migrationSQL = readFileSync(migrationPath, 'utf-8');
    console.log(`   ✅ Migration file loaded: ${MIGRATION_FILE}\n`);

    // Execute migration
    console.log('3️⃣ Executing migration...');
    console.log('   (This may take a few seconds...)\n');

    await sql.query(migrationSQL as any);
    console.log('   ✅ Migration executed successfully!\n');

    // Verify table creation
    console.log('4️⃣ Verifying table creation...');
    const tableCheck = await sql`
      SELECT table_name, column_name, data_type
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    if (tableCheck.rows.length > 0) {
      console.log('   ✅ Table "contact_submissions" created successfully!');
      console.log(`   📊 Columns: ${tableCheck.rows.length}\n`);

      // Display column details
      console.log('   Table Structure:');
      tableCheck.rows.forEach((row: any) => {
        console.log(`   - ${row.column_name}: ${row.data_type}`);
      });
      console.log('');

      // Check indexes
      console.log('5️⃣ Verifying indexes...');
      const indexCheck = await sql`
        SELECT indexname, indexdef
        FROM pg_indexes
        WHERE tablename = 'contact_submissions'
      `;

      if (indexCheck.rows.length > 0) {
        console.log(`   ✅ Indexes created: ${indexCheck.rows.length}`);
        indexCheck.rows.forEach((row: any) => {
          console.log(`   - ${row.indexname}`);
        });
        console.log('');
      }

      // Check triggers
      console.log('6️⃣ Verifying triggers...');
      const triggerCheck = await sql`
        SELECT trigger_name, event_manipulation
        FROM information_schema.triggers
        WHERE event_object_table = 'contact_submissions'
      `;

      if (triggerCheck.rows.length > 0) {
        console.log(`   ✅ Triggers created: ${triggerCheck.rows.length}`);
        triggerCheck.rows.forEach((row: any) => {
          console.log(`   - ${row.trigger_name} (${row.event_manipulation})`);
        });
        console.log('');
      }

      console.log('✨ Migration completed successfully!\n');
      console.log('🎉 Database is ready for contact form submissions!');
    } else {
      console.log('   ❌ Table creation verification failed!\n');
    }

  } catch (error) {
    console.error('❌ Migration failed!');
    console.error('Error:', error);
    process.exit(1);
  }
}

// Run the migration
runMigration().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
