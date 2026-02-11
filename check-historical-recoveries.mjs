/**
 * Test script to verify historical_recoveries table exists and has data
 * Run with: node check-historical-recoveries.mjs
 */

import { sql } from '@vercel/postgres';

async function verifyTable() {
  console.log('🔍 Checking historical_recoveries table...\n');

  try {
    // Check if table exists and count records
    const result = await sql`
      SELECT COUNT(*) as count
      FROM historical_recoveries
    `;

    const count = result.rows[0].count;
    console.log(`✅ Table exists! Found ${count} records.\n`);

    if (count > 0) {
      // Show sample records
      const samples = await sql`
        SELECT state, county, amount, type, date
        FROM historical_recoveries
        ORDER BY date DESC
        LIMIT 5
      `;

      console.log('📊 Sample records (most recent):');
      console.table(samples.rows);
    } else {
      console.log('⚠️  Table is empty. You need to run the seed script.');
      console.log('📝 Run: psql -f migrations/004_seed_historical_recoveries.sql');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);

    if (error.message.includes('does not exist')) {
      console.log('\n🔧 Table does not exist. You need to create it first.');
      console.log('📝 Run: psql -f migrations/004_create_historical_recoveries.sql');
      console.log('📝 Then: psql -f migrations/004_seed_historical_recoveries.sql');
    }
  }
}

verifyTable();
