/**
 * SQL File Runner
 *
 * Executes SQL files against the Neon PostgreSQL database
 * Usage: node scripts/run-sql-file.js <filename>
 * Example: node scripts/run-sql-file.js 004_create_historical_recoveries.sql
 */

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');
const fs = require('fs');
const path = require('path');

async function runSQLFile(filename) {
  console.log(`\n========================================`);
  console.log(`SQL FILE RUNNER`);
  console.log(`========================================\n`);

  // Construct full path to the SQL file
  const sqlFilePath = path.join(__dirname, '..', 'migrations', filename);

  console.log(`📄 Reading file: ${filename}`);
  console.log(`📍 Full path: ${sqlFilePath}\n`);

  // Check if file exists
  if (!fs.existsSync(sqlFilePath)) {
    console.error(`❌ Error: File not found: ${sqlFilePath}`);
    process.exit(1);
  }

  // Read the SQL file
  const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');

  console.log(`📊 File size: ${sqlContent.length} bytes`);
  console.log(`\n⚡ Executing SQL...\n`);
  console.log(`----------------------------------------\n`);

  try {
    // Execute the SQL
    const result = await sql.query(sqlContent);

    console.log(`\n----------------------------------------\n`);
    console.log(`✅ SQL executed successfully!\n`);

    // Display results if any
    if (result && result.rows) {
      console.log(`📊 Query returned ${result.rows.length} rows:\n`);
      if (result.rows.length > 0) {
        console.table(result.rows.slice(0, 20)); // Show first 20 rows
        if (result.rows.length > 20) {
          console.log(`... and ${result.rows.length - 20} more rows\n`);
        }
      }
    }

    console.log(`========================================\n`);
    console.log(`✨ SQL file execution complete!\n`);
    console.log(`========================================\n`);

    process.exit(0);
  } catch (error) {
    console.error(`\n----------------------------------------\n`);
    console.error(`❌ SQL execution failed!\n`);
    console.error(`Error:`, error.message);
    console.error(`\n========================================\n`);
    process.exit(1);
  }
}

// Get filename from command line argument
const filename = process.argv[2];

if (!filename) {
  console.error(`\n❌ Error: No SQL file specified\n`);
  console.error(`Usage: node scripts/run-sql-file.js <filename>`);
  console.error(`Example: node scripts/run-sql-file.js 004_create_historical_recoveries.sql\n`);
  console.error(`Available SQL files in migrations/:`);
  const migrationsDir = path.join(__dirname, '..', 'migrations');
  const files = fs.readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql'))
    .sort();
  files.forEach(f => console.error(`   - ${f}`));
  console.error(``);
  process.exit(1);
}

// Run the SQL file
runSQLFile(filename);
