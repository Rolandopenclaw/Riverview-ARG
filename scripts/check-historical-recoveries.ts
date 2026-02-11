import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkHistoricalRecoveries() {
  try {
    console.log('🔍 Checking historical_recoveries table...\n');

    // Check if table exists
    const tableCheck = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'historical_recoveries'
    `;

    if (tableCheck.rows.length === 0) {
      console.log('❌ historical_recoveries table does NOT exist!');
      process.exit(1);
    }

    console.log('✅ historical_recoveries table exists!\n');

    // Check table structure
    const columns = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'historical_recoveries'
      ORDER BY ordinal_position
    `;

    console.log('Table structure:');
    columns.rows.forEach(col => {
      console.log(`  - ${col.column_name}: ${col.data_type} (nullable: ${col.is_nullable})`);
    });

    // Check record count
    const countResult = await sql`SELECT COUNT(*) as count FROM historical_recoveries`;
    console.log(`\nTotal records: ${countResult.rows[0].count}`);

    // Sample data
    const sample = await sql`SELECT * FROM historical_recoveries LIMIT 3`;
    console.log('\nSample records:');
    sample.rows.forEach(row => {
      console.log(`  [${row.id}] ${row.state} - ${row.county}: $${row.amount} (${row.type}) - ${row.date}`);
    });

    // Check indexes
    const indexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'historical_recoveries'
      ORDER BY indexname
    `;

    console.log('\nIndexes:');
    indexes.rows.forEach(idx => {
      console.log(`  - ${idx.indexname}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

checkHistoricalRecoveries();
