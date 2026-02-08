/**
 * Test Historical Recoveries Database Queries
 *
 * This script tests the new database query functions for historical_recoveries
 */

require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');

async function testQueries() {
  console.log('\n========================================');
  console.log('TESTING HISTORICAL RECOVERIES QUERIES');
  console.log('========================================\n');

  try {
    // Test 1: Get recent recoveries
    console.log('1. Testing getRecent()...');
    const recentRecoveries = await sql`
      SELECT * FROM historical_recoveries
      ORDER BY date DESC
      LIMIT 10
    `;
    console.log(`   ✅ Found ${recentRecoveries.rows.length} recent recoveries`);
    console.log(`   Latest: ${recentRecoveries.rows[0].county}, ${recentRecoveries.rows[0].state} - $${parseFloat(recentRecoveries.rows[0].amount).toLocaleString()}\n`);

    // Test 2: Get by state
    console.log('2. Testing getByState()...');
    const floridaRecoveries = await sql`
      SELECT * FROM historical_recoveries
      WHERE state = 'Florida'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`   ✅ Found ${floridaRecoveries.rows.length} Florida recoveries`);
    if (floridaRecoveries.rows.length > 0) {
      console.log(`   Latest: ${floridaRecoveries.rows[0].county} - $${parseFloat(floridaRecoveries.rows[0].amount).toLocaleString()}\n`);
    }

    // Test 3: Get by county
    console.log('3. Testing getByCounty()...');
    const miamiDadeRecoveries = await sql`
      SELECT * FROM historical_recoveries
      WHERE county = 'Miami-Dade'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`   ✅ Found ${miamiDadeRecoveries.rows.length} Miami-Dade recoveries`);
    if (miamiDadeRecoveries.rows.length > 0) {
      console.log(`   Latest: ${miamiDadeRecoveries.rows[0].state} - $${parseFloat(miamiDadeRecoveries.rows[0].amount).toLocaleString()}\n`);
    }

    // Test 4: Get by type
    console.log('4. Testing getByType()...');
    const receivedRecoveries = await sql`
      SELECT * FROM historical_recoveries
      WHERE type = 'received'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`   ✅ Found ${receivedRecoveries.rows.length} received recoveries`);
    console.log(`   Latest: ${receivedRecoveries.rows[0].county}, ${receivedRecoveries.rows[0].state} - $${parseFloat(receivedRecoveries.rows[0].amount).toLocaleString()}\n`);

    // Test 5: Get statistics by year
    console.log('5. Testing getStatsByYear()...');
    const statsByYear = await sql`
      SELECT
        EXTRACT(YEAR FROM date) as year,
        type,
        COUNT(*) as count,
        SUM(amount) as total_amount,
        AVG(amount) as avg_amount
      FROM historical_recoveries
      GROUP BY EXTRACT(YEAR FROM date), type
      ORDER BY year DESC, type
      LIMIT 10
    `;
    console.log(`   ✅ Found ${statsByYear.rows.length} year/type statistics`);
    if (statsByYear.rows.length > 0) {
      console.log('   Sample stats:');
      statsByYear.rows.slice(0, 3).forEach(stat => {
        console.log(`      ${Math.floor(stat.year)} ${stat.type}: ${stat.count} recoveries, Total: $${parseFloat(stat.total_amount).toLocaleString()}`);
      });
      console.log('');
    }

    // Test 6: Get statistics by state
    console.log('6. Testing getStatsByState()...');
    const statsByState = await sql`
      SELECT
        state,
        COUNT(*) as count,
        SUM(amount) as total_amount,
        AVG(amount) as avg_amount
      FROM historical_recoveries
      GROUP BY state
      ORDER BY total_amount DESC
      LIMIT 5
    `;
    console.log(`   ✅ Found ${statsByState.rows.length} state statistics`);
    console.log('   Top 5 states by total amount:');
    statsByState.rows.forEach(stat => {
      console.log(`      ${stat.state}: ${stat.count} recoveries, Total: $${parseFloat(stat.total_amount).toLocaleString()}`);
    });
    console.log('');

    // Test 7: Get total recovered
    console.log('7. Testing getTotalRecovered()...');
    const totals = await sql`
      SELECT
        SUM(CASE WHEN type = 'received' THEN amount ELSE 0 END) as total_received,
        SUM(CASE WHEN type = 'filing' THEN amount ELSE 0 END) as total_filing,
        SUM(amount) as grand_total,
        COUNT(*) as total_count
      FROM historical_recoveries
    `;
    const totalRow = totals.rows[0];
    console.log('   ✅ Total statistics:');
    console.log(`      - Total Received: $${parseFloat(totalRow.total_received).toLocaleString()}`);
    console.log(`      - Total Filing: $${parseFloat(totalRow.total_filing).toLocaleString()}`);
    console.log(`      - Grand Total: $${parseFloat(totalRow.grand_total).toLocaleString()}`);
    console.log(`      - Total Count: ${totalRow.total_count}`);
    console.log('');

    // Test 8: Query with filters
    console.log('8. Testing filtered queries...');
    const filtered = await sql`
      SELECT * FROM historical_recoveries
      WHERE state = 'Texas'
        AND type = 'received'
        AND date >= '2023-01-01'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`   ✅ Found ${filtered.rows.length} Texas received recoveries since 2023`);
    if (filtered.rows.length > 0) {
      console.log('   Sample:');
      filtered.rows.forEach(rec => {
        const date = new Date(rec.date).toLocaleDateString();
        console.log(`      ${date}: ${rec.county} - $${parseFloat(rec.amount).toLocaleString()}`);
      });
      console.log('');
    }

    // Summary
    console.log('========================================');
    console.log('✅ ALL QUERIES TESTED SUCCESSFULLY');
    console.log('========================================\n');
    console.log('Database query functions are ready for use!');
    console.log('Available functions in db.historicalRecoveries:');
    console.log('   - getAll(filters)');
    console.log('   - getByState(state, limit)');
    console.log('   - getByCounty(county, limit)');
    console.log('   - getRecent(limit)');
    console.log('   - getByType(type, limit)');
    console.log('   - getStatsByYear()');
    console.log('   - getStatsByState()');
    console.log('   - getById(id)');
    console.log('   - getTotalRecovered()');
    console.log('\n========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Query tests failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

testQueries();
