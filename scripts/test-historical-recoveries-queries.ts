import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function testQueries() {
  try {
    console.log('🔍 Testing historical_recoveries queries...\n');

    // Test 1: Get recent recoveries
    console.log('Test 1: Get recent recoveries');
    const recent = await sql`
      SELECT * FROM historical_recoveries
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`✅ Found ${recent.rows.length} recent recoveries`);
    recent.rows.forEach(row => {
      console.log(`  - ${row.state} - ${row.county}: $${row.amount} (${row.type}) - ${row.date.toISOString().split('T')[0]}`);
    });

    // Test 2: Get by state
    console.log('\nTest 2: Get recoveries by state (Florida)');
    const byState = await sql`
      SELECT * FROM historical_recoveries
      WHERE state = 'Florida'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`✅ Found ${byState.rows.length} Florida recoveries`);

    // Test 3: Get by county
    console.log('\nTest 3: Get recoveries by county (Miami-Dade)');
    const byCounty = await sql`
      SELECT * FROM historical_recoveries
      WHERE county = 'Miami-Dade'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`✅ Found ${byCounty.rows.length} Miami-Dade recoveries`);

    // Test 4: Get by type
    console.log('\nTest 4: Get recoveries by type (received)');
    const byType = await sql`
      SELECT * FROM historical_recoveries
      WHERE type = 'received'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`✅ Found ${byType.rows.length} received recoveries`);

    // Test 5: Get stats by year
    console.log('\nTest 5: Get statistics by year');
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
    `;
    console.log(`✅ Found ${statsByYear.rows.length} year/type stat groups`);
    statsByYear.rows.slice(0, 5).forEach(row => {
      console.log(`  - ${row.year} - ${row.type}: ${row.count} records, Total: $${row.total_amount}, Avg: $${Math.round(row.avg_amount)}`);
    });

    // Test 6: Get stats by state
    console.log('\nTest 6: Get statistics by state');
    const statsByState = await sql`
      SELECT
        state,
        COUNT(*) as count,
        SUM(amount) as total_amount,
        AVG(amount) as avg_amount
      FROM historical_recoveries
      GROUP BY state
      ORDER BY total_amount DESC
    `;
    console.log(`✅ Found ${statsByState.rows.length} states`);
    statsByState.rows.slice(0, 5).forEach(row => {
      console.log(`  - ${row.state}: ${row.count} records, Total: $${row.total_amount}, Avg: $${Math.round(row.avg_amount)}`);
    });

    // Test 7: Get total recovered
    console.log('\nTest 7: Get total recovered amounts');
    const total = await sql`
      SELECT
        SUM(CASE WHEN type = 'received' THEN amount ELSE 0 END) as total_received,
        SUM(CASE WHEN type = 'filing' THEN amount ELSE 0 END) as total_filing,
        SUM(amount) as grand_total,
        COUNT(*) as total_count
      FROM historical_recoveries
    `;
    console.log(`✅ Total Statistics:`);
    console.log(`  - Total Received: $${total.rows[0].total_received}`);
    console.log(`  - Total Filing: $${total.rows[0].total_filing}`);
    console.log(`  - Grand Total: $${total.rows[0].grand_total}`);
    console.log(`  - Total Count: ${total.rows[0].total_count}`);

    // Test 8: Date range query
    console.log('\nTest 8: Query by date range (2024-01-01 to 2024-12-31)');
    const dateRange = await sql`
      SELECT * FROM historical_recoveries
      WHERE date >= '2024-01-01' AND date <= '2024-12-31'
      ORDER BY date DESC
      LIMIT 5
    `;
    console.log(`✅ Found ${dateRange.rows.length} recoveries in 2024`);

    console.log('\n✅ All query tests passed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Query test failed:', error);
    process.exit(1);
  }
}

testQueries();
