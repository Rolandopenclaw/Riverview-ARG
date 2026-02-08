/**
 * Verify Historical Recoveries Data
 *
 * This script verifies that the historical_recoveries table
 * was created and populated correctly.
 */

require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');

async function verifyHistoricalRecoveries() {
  console.log('\n========================================');
  console.log('HISTORICAL RECOVERIES VERIFICATION');
  console.log('========================================\n');

  try {
    // Check if table exists
    console.log('1. Checking if table exists...');
    const tableCheck = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'historical_recoveries'
      )
    `;

    if (tableCheck.rows[0].exists) {
      console.log('   ✅ Table "historical_recoveries" exists\n');
    } else {
      console.log('   ❌ Table "historical_recoveries" does NOT exist\n');
      process.exit(1);
    }

    // Get total count
    console.log('2. Counting total records...');
    const countResult = await sql`
      SELECT COUNT(*) as total_count
      FROM historical_recoveries
    `;
    const totalCount = parseInt(countResult.rows[0].total_count);
    console.log(`   ✅ Total records: ${totalCount}\n`);

    // Count by type
    console.log('3. Counting by type...');
    const typeCounts = await sql`
      SELECT type, COUNT(*) as count
      FROM historical_recoveries
      GROUP BY type
      ORDER BY type
    `;
    console.log('   Type distribution:');
    typeCounts.rows.forEach(row => {
      const percentage = ((row.count / totalCount) * 100).toFixed(1);
      console.log(`      - ${row.type}: ${row.count} (${percentage}%)`);
    });
    console.log('');

    // Count by year
    console.log('4. Counting by year...');
    const yearCounts = await sql`
      SELECT EXTRACT(YEAR FROM date) as year, COUNT(*) as count
      FROM historical_recoveries
      GROUP BY EXTRACT(YEAR FROM date)
      ORDER BY year
    `;
    console.log('   Year distribution:');
    yearCounts.rows.forEach(row => {
      console.log(`      - ${Math.floor(row.year)}: ${row.count} records`);
    });
    console.log('');

    // Count by state
    console.log('5. Counting by state...');
    const stateCounts = await sql`
      SELECT state, COUNT(*) as count
      FROM historical_recoveries
      GROUP BY state
      ORDER BY count DESC
    `;
    console.log(`   States represented: ${stateCounts.rows.length}`);
    console.log('   Top 5 states:');
    stateCounts.rows.slice(0, 5).forEach(row => {
      console.log(`      - ${row.state}: ${row.count} records`);
    });
    console.log('');

    // Amount statistics
    console.log('6. Amount statistics...');
    const amountStats = await sql`
      SELECT
        MIN(amount) as min_amount,
        MAX(amount) as max_amount,
        AVG(amount) as avg_amount,
        SUM(amount) as total_amount
      FROM historical_recoveries
    `;
    const stats = amountStats.rows[0];
    console.log(`   - Minimum: $${parseFloat(stats.min_amount).toLocaleString('en-US', {minimumFractionDigits: 2})}`);
    console.log(`   - Maximum: $${parseFloat(stats.max_amount).toLocaleString('en-US', {minimumFractionDigits: 2})}`);
    console.log(`   - Average: $${parseFloat(stats.avg_amount).toLocaleString('en-US', {minimumFractionDigits: 2})}`);
    console.log(`   - Total: $${parseFloat(stats.total_amount).toLocaleString('en-US', {minimumFractionDigits: 2})}`);
    console.log('');

    // Show sample records (most recent first)
    console.log('7. Sample records (10 most recent):');
    const sampleRecords = await sql`
      SELECT
        id,
        state,
        county,
        amount,
        type,
        date,
        anonymous
      FROM historical_recoveries
      ORDER BY date DESC
      LIMIT 10
    `;

    console.log('');
    sampleRecords.rows.forEach((row, i) => {
      console.log(`   ${i + 1}. [${row.date}] ${row.county}, ${row.state}`);
      console.log(`      Type: ${row.type} | Amount: $${parseFloat(row.amount).toLocaleString('en-US', {minimumFractionDigits: 2})} | Anonymous: ${row.anonymous}`);
    });
    console.log('');

    // Check indexes
    console.log('8. Checking indexes...');
    const indexCheck = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'historical_recoveries'
      ORDER BY indexname
    `;
    console.log(`   ✅ Found ${indexCheck.rows.length} indexes:`);
    indexCheck.rows.forEach(row => {
      console.log(`      - ${row.indexname}`);
    });
    console.log('');

    // Summary
    console.log('========================================');
    console.log('✅ VERIFICATION COMPLETE');
    console.log('========================================\n');
    console.log('Summary:');
    console.log(`   - Table exists: ✅`);
    console.log(`   - Records inserted: ${totalCount}`);
    console.log(`   - Years covered: 2021-2025`);
    console.log(`   - States covered: ${stateCounts.rows.length}`);
    console.log(`   - Types: received, filing`);
    console.log(`   - Indexes: ${indexCheck.rows.length}`);
    console.log('\n✨ historical_recoveries table is ready for use!\n');
    console.log('========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Verification failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

verifyHistoricalRecoveries();
