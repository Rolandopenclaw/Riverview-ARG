/**
 * Feature #1 Verification Script
 * Tests PostgreSQL database connection and schema
 */

// Load environment variables from .env.local
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');

async function verifyFeature1() {
  console.log('='.repeat(80));
  console.log('Feature #1 Regression Test: Configure PostgreSQL Database Connection');
  console.log('='.repeat(80));
  console.log();

  const results = {
    steps: [],
    passed: 0,
    failed: 0
  };

  // Step 1: Test database connection
  console.log('Step 1: Testing database connection...');
  try {
    const result = await sql`SELECT 1 as health_check`;
    if (result.rows.length > 0) {
      console.log('✅ PASS: Database connection successful');
      results.steps.push({ step: 1, status: 'PASS', message: 'Database connection successful' });
      results.passed++;
    } else {
      console.log('❌ FAIL: Database connection returned no rows');
      results.steps.push({ step: 1, status: 'FAIL', message: 'Database connection returned no rows' });
      results.failed++;
    }
  } catch (error) {
    console.log('❌ FAIL: Database connection failed:', error.message);
    results.steps.push({ step: 1, status: 'FAIL', message: `Database connection failed: ${error.message}` });
    results.failed++;
  }
  console.log();

  // Step 2: Check if contact_submissions table exists
  console.log('Step 2: Checking contact_submissions table...');
  try {
    const result = await sql`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;
    if (result.rows.length > 0) {
      console.log('✅ PASS: contact_submissions table exists');
      console.log(`   Found ${result.rows.length} columns:`);
      result.rows.forEach(row => {
        console.log(`   - ${row.column_name}: ${row.data_type} (nullable: ${row.is_nullable})`);
      });
      results.steps.push({ step: 2, status: 'PASS', message: `contact_submissions table exists with ${result.rows.length} columns` });
      results.passed++;
    } else {
      console.log('❌ FAIL: contact_submissions table not found');
      results.steps.push({ step: 2, status: 'FAIL', message: 'contact_submissions table not found' });
      results.failed++;
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking contact_submissions table:', error.message);
    results.steps.push({ step: 2, status: 'FAIL', message: `Error checking table: ${error.message}` });
    results.failed++;
  }
  console.log();

  // Step 3: Check if chat_sessions table exists
  console.log('Step 3: Checking chat_sessions table...');
  try {
    const result = await sql`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'chat_sessions'
      ORDER BY ordinal_position
    `;
    if (result.rows.length > 0) {
      console.log('✅ PASS: chat_sessions table exists');
      console.log(`   Found ${result.rows.length} columns:`);
      result.rows.forEach(row => {
        console.log(`   - ${row.column_name}: ${row.data_type} (nullable: ${row.is_nullable})`);
      });
      results.steps.push({ step: 3, status: 'PASS', message: `chat_sessions table exists with ${result.rows.length} columns` });
      results.passed++;
    } else {
      console.log('❌ FAIL: chat_sessions table not found');
      results.steps.push({ step: 3, status: 'FAIL', message: 'chat_sessions table not found' });
      results.failed++;
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking chat_sessions table:', error.message);
    results.steps.push({ step: 3, status: 'FAIL', message: `Error checking table: ${error.message}` });
    results.failed++;
  }
  console.log();

  // Step 4: Check if chat_messages table exists
  console.log('Step 4: Checking chat_messages table...');
  try {
    const result = await sql`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'chat_messages'
      ORDER BY ordinal_position
    `;
    if (result.rows.length > 0) {
      console.log('✅ PASS: chat_messages table exists');
      console.log(`   Found ${result.rows.length} columns:`);
      result.rows.forEach(row => {
        console.log(`   - ${row.column_name}: ${row.data_type} (nullable: ${row.is_nullable})`);
      });
      results.steps.push({ step: 4, status: 'PASS', message: `chat_messages table exists with ${result.rows.length} columns` });
      results.passed++;
    } else {
      console.log('❌ FAIL: chat_messages table not found');
      results.steps.push({ step: 4, status: 'FAIL', message: 'chat_messages table not found' });
      results.failed++;
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking chat_messages table:', error.message);
    results.steps.push({ step: 4, status: 'FAIL', message: `Error checking table: ${error.message}` });
    results.failed++;
  }
  console.log();

  // Step 5: Test CRUD operation - SELECT
  console.log('Step 5: Testing CRUD operation (SELECT)...');
  try {
    const result = await sql`
      SELECT COUNT(*) as count
      FROM contact_submissions
    `;
    console.log('✅ PASS: SELECT operation successful');
    console.log(`   Total contact_submissions: ${result.rows[0].count}`);
    results.steps.push({ step: 5, status: 'PASS', message: `SELECT operation successful (${result.rows[0].count} rows)` });
    results.passed++;
  } catch (error) {
    console.log('❌ FAIL: SELECT operation failed:', error.message);
    results.steps.push({ step: 5, status: 'FAIL', message: `SELECT failed: ${error.message}` });
    results.failed++;
  }
  console.log();

  // Step 6: Test database utility functions (file check only)
  console.log('Step 6: Testing database utility functions...');
  try {
    // Check if the db.ts file exists and can be read
    const fs = require('fs');
    const dbFilePath = './src/lib/db.ts';

    if (fs.existsSync(dbFilePath)) {
      const content = fs.readFileSync(dbFilePath, 'utf8');

      // Check for key exports
      const hasSql = content.includes('export { sql }');
      const hasCheckConnection = content.includes('checkDatabaseConnection');
      const hasContactSubmissions = content.includes('contactSubmissions:');
      const hasChatSessions = content.includes('chatSessions:');
      const hasChatMessages = content.includes('chatMessages:');

      if (hasSql && hasCheckConnection && hasContactSubmissions && hasChatSessions && hasChatMessages) {
        console.log('✅ PASS: Database utility functions are properly exported');
        console.log('   Available exports:');
        console.log('   - sql query executor');
        console.log('   - checkDatabaseConnection()');
        console.log('   - db.contactSubmissions CRUD functions');
        console.log('   - db.chatSessions CRUD functions');
        console.log('   - db.chatMessages CRUD functions');
        results.steps.push({ step: 6, status: 'PASS', message: 'All database utility functions are exported' });
        results.passed++;
      } else {
        console.log('❌ FAIL: Database utility functions not properly exported');
        console.log(`   Missing exports: sql=${hasSql}, checkConnection=${hasCheckConnection}, contactSubmissions=${hasContactSubmissions}, chatSessions=${hasChatSessions}, chatMessages=${hasChatMessages}`);
        results.steps.push({ step: 6, status: 'FAIL', message: 'Database utility functions not properly exported' });
        results.failed++;
      }
    } else {
      console.log('❌ FAIL: Database utility file not found');
      results.steps.push({ step: 6, status: 'FAIL', message: 'db.ts file not found' });
      results.failed++;
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking database utility functions:', error.message);
    results.steps.push({ step: 6, status: 'FAIL', message: `Error: ${error.message}` });
    results.failed++;
  }
  console.log();

  // Summary
  console.log('='.repeat(80));
  console.log('VERIFICATION SUMMARY');
  console.log('='.repeat(80));
  console.log(`Total Steps: ${results.steps.length}`);
  console.log(`Passed: ${results.passed}`);
  console.log(`Failed: ${results.failed}`);
  console.log(`Skipped: ${results.steps.filter(s => s.status === 'SKIP').length}`);
  console.log();

  if (results.failed === 0) {
    console.log('✅ ALL TESTS PASSED - Feature #1 is working correctly');
  } else {
    console.log('❌ SOME TESTS FAILED - Regression detected in Feature #1');
  }
  console.log('='.repeat(80));

  return {
    success: results.failed === 0,
    results
  };
}

// Run verification
verifyFeature1()
  .then(result => {
    process.exit(result.success ? 0 : 1);
  })
  .catch(error => {
    console.error('Verification script error:', error);
    process.exit(1);
  });
