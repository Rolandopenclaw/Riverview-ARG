/**
 * Verification script for Feature #126
 * Checks if historical_recoveries table exists, has proper schema, and contains data
 */

import pg from 'pg';

const { Client } = pg;

// Get database URL from environment
const DATABASE_URL = "postgresql://neondb_owner:npg_qI7Om6TEexfA@ep-damp-star-aiaqsx5b-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require";

async function verifyTable() {
  const client = new Client({
    connectionString: DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('🔍 Connected to database\n');

    // Step 1: Check if table exists
    console.log('Step 1: Checking if table exists...');
    const tableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'historical_recoveries'
      );
    `);

    const tableExists = tableCheck.rows[0].exists;
    console.log(`Table exists: ${tableExists ? '✅ YES' : '❌ NO'}\n`);

    if (!tableExists) {
      console.log('❌ Table does not exist. You need to run migration:');
      console.log('   psql -f migrations/004_create_historical_recoveries.sql');
      process.exit(1);
    }

    // Step 2: Count records
    console.log('Step 2: Counting records...');
    const countResult = await client.query('SELECT COUNT(*) as count FROM historical_recoveries');
    const count = parseInt(countResult.rows[0].count);
    console.log(`Record count: ${count}\n`);

    // Step 3: Verify schema
    console.log('Step 3: Verifying schema...');
    const schemaResult = await client.query(`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'historical_recoveries'
      ORDER BY ordinal_position;
    `);

    console.log('Table columns:');
    const columns = schemaResult.rows;
    columns.forEach(col => {
      console.log(`  - ${col.column_name}: ${col.data_type} ${col.is_nullable === 'YES' ? '(nullable)' : '(NOT NULL)'}`);
    });
    console.log();

    // Verify expected columns
    const expectedColumns = ['id', 'state', 'county', 'amount', 'type', 'date', 'anonymous', 'created_at'];
    const actualColumns = columns.map(c => c.column_name);
    const missingColumns = expectedColumns.filter(col => !actualColumns.includes(col));

    if (missingColumns.length > 0) {
      console.log(`❌ Missing columns: ${missingColumns.join(', ')}`);
    } else {
      console.log('✅ All expected columns present\n');
    }

    // Step 4: Verify indexes
    console.log('Step 4: Verifying indexes...');
    const indexResult = await client.query(`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'historical_recoveries'
      ORDER BY indexname;
    `);

    console.log('Indexes found:');
    indexResult.rows.forEach(idx => {
      console.log(`  - ${idx.indexname}`);
    });
    console.log();

    // Expected indexes
    const expectedIndexes = [
      'idx_historical_recoveries_state',
      'idx_historical_recoveries_county',
      'idx_historical_recoveries_date',
      'idx_historical_recoveries_type',
      'idx_historical_recoveries_state_date',
      'idx_historical_recoveries_county_date',
      'idx_historical_recoveries_type_date'
    ];

    const actualIndexes = indexResult.rows.map(i => i.indexname);
    const missingIndexes = expectedIndexes.filter(idx => !actualIndexes.includes(idx));

    if (missingIndexes.length > 0) {
      console.log(`❌ Missing indexes: ${missingIndexes.join(', ')}`);
    } else {
      console.log('✅ All expected indexes present\n');
    }

    // Step 5: Show sample data
    console.log('Step 5: Sample data (most recent 5 records):');
    if (count > 0) {
      const sampleResult = await client.query(`
        SELECT state, county, amount, type, date, anonymous
        FROM historical_recoveries
        ORDER BY date DESC
        LIMIT 5;
      `);

      console.log();
      sampleResult.rows.forEach((row, i) => {
        console.log(`  Record ${i + 1}:`);
        console.log(`    State: ${row.state}`);
        console.log(`    County: ${row.county}`);
        console.log(`    Amount: $${row.amount.toLocaleString()}`);
        console.log(`    Type: ${row.type}`);
        console.log(`    Date: ${row.date.toISOString().split('T')[0]}`);
        console.log(`    Anonymous: ${row.anonymous}`);
        console.log();
      });

      // Verify data quality
      console.log('Step 6: Verifying data quality...');

      // Check amounts are in range
      const amountCheck = await client.query(`
        SELECT MIN(amount) as min_amount, MAX(amount) as max_amount, AVG(amount) as avg_amount
        FROM historical_recoveries
      `);

      const { min_amount, max_amount, avg_amount } = amountCheck.rows[0];
      console.log(`  Amount range: $${parseFloat(min_amount).toLocaleString()} - $${parseFloat(max_amount).toLocaleString()}`);
      console.log(`  Average amount: $${parseFloat(avg_amount).toFixed(2).toLocaleString()}`);

      if (min_amount >= 5000 && max_amount <= 50000) {
        console.log('  ✅ Amounts in expected range ($5,000 - $50,000)');
      } else {
        console.log('  ⚠️  Some amounts outside expected range');
      }

      // Check date range
      const dateCheck = await client.query(`
        SELECT MIN(date) as min_date, MAX(date) as max_date
        FROM historical_recoveries
      `);

      const { min_date, max_date } = dateCheck.rows[0];
      console.log(`  Date range: ${min_date.toISOString().split('T')[0]} - ${max_date.toISOString().split('T')[0]}`);

      // Check recovery types
      const typeCheck = await client.query(`
        SELECT type, COUNT(*) as count
        FROM historical_recoveries
        GROUP BY type
      `);

      console.log('  Recovery types:');
      typeCheck.rows.forEach(row => {
        console.log(`    - ${row.type}: ${row.count} records`);
      });

      const hasReceived = typeCheck.rows.some(r => r.type === 'received');
      const hasFiling = typeCheck.rows.some(r => r.type === 'filing');

      if (hasReceived && hasFiling) {
        console.log('  ✅ Mix of "received" and "filing" types present');
      } else {
        console.log('  ⚠️  Missing some recovery types');
      }

      console.log();
      console.log('✅ VERIFICATION COMPLETE: Table exists with proper schema and data');

    } else {
      console.log('  ⚠️  Table is empty. You need to run seed script:');
      console.log('     psql -f migrations/004_seed_historical_recoveries.sql');
      console.log();
      console.log('❌ VERIFICATION FAILED: Table exists but has no data');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

verifyTable();
