/**
 * Create Counties Table and Import Data
 *
 * Run with: node migrations/create-counties-table.js
 */

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');
const fs = require('fs');
const path = require('path');

// Read the migration SQL
const migrationPath = path.join(__dirname, '005_create_counties_table.sql');
const migrationSQL = fs.readFileSync(migrationPath, 'utf-8');

async function createTable() {
  console.log('🚀 Creating counties table...\n');

  try {
    // Read and execute the migration file
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    for (const statement of statements) {
      try {
        await sql.query(statement);
        console.log('✅ Executed statement successfully');
      } catch (error) {
        // Ignore "already exists" errors
        if (!error.message.includes('already exists') && !error.message.includes('duplicate')) {
          console.error('❌ Error:', error.message);
          throw error;
        }
      }
    }

    console.log('\n✅ Counties table created successfully!\n');

    // Check if table exists
    const result = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'counties'
      )
    `;

    if (result.rows[0].exists) {
      console.log('✅ Table "counties" exists in database\n');
    }

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Fatal error:', error);
    process.exit(1);
  }
}

createTable();
