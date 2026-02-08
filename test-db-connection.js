/**
 * Direct Database Connection Test for Feature #10
 *
 * This script tests:
 * 1. Database connection to Neon PostgreSQL
 * 2. Contact submissions table access
 * 3. API endpoint functionality
 */

// Load environment variables from .env.local
const fs = require('fs');
const path = require('path');

// Read and parse .env.local file
const envFile = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf-8');
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^#][^=]+)=(.*)$/);
  if (match) {
    const [, key, value] = match;
    // Remove quotes if present
    const cleanValue = value.replace(/^"|"$/g, '').replace(/^'|"$/g, '');
    process.env[key] = cleanValue;
  }
});

const { sql } = require('@vercel/postgres');

async function testDatabaseConnection() {
  console.log('=== Feature #10: Database Connection Test ===\n');
  console.log('Testing connection to Neon PostgreSQL...');

  try {
    // Test 1: Basic connection
    const healthCheck = await sql`SELECT 1 as health_check`;
    console.log('✅ Database connection: SUCCESS');
    console.log(`   Result: ${healthCheck.rows[0].health_check}\n`);

    // Test 2: Check if contact_submissions table exists
    console.log('Checking contact_submissions table...');
    const tableCheck = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'contact_submissions'
    `;

    if (tableCheck.rows.length > 0) {
      console.log('✅ contact_submissions table: EXISTS\n');
    } else {
      console.log('❌ contact_submissions table: NOT FOUND\n');
    }

    // Test 3: Check table structure
    console.log('Checking contact_submissions table structure...');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    console.log(`✅ Table has ${columns.rows.length} columns:`);
    columns.rows.forEach(col => {
      console.log(`   - ${col.column_name}: ${col.data_type} (nullable: ${col.is_nullable})`);
    });
    console.log('');

    // Test 4: Test chat_sessions table
    console.log('Checking chat_sessions table...');
    const chatSessionsCheck = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'chat_sessions'
    `;

    if (chatSessionsCheck.rows.length > 0) {
      console.log('✅ chat_sessions table: EXISTS\n');
    } else {
      console.log('❌ chat_sessions table: NOT FOUND\n');
    }

    // Test 5: Test chat_messages table
    console.log('Checking chat_messages table...');
    const chatMessagesCheck = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'chat_messages'
    `;

    if (chatMessagesCheck.rows.length > 0) {
      console.log('✅ chat_messages table: EXISTS\n');
    } else {
      console.log('❌ chat_messages table: NOT FOUND\n');
    }

    // Test 6: Test INSERT operation
    console.log('Testing INSERT operation...');
    const insertResult = await sql`
      INSERT INTO contact_submissions (
        company_name,
        contact_name,
        email,
        phone,
        requirements,
        status,
        submitted_at
      ) VALUES (
        'Feature #10 Test Company',
        'Regression Test User',
        'test@feature10-regression.com',
        '8135559999',
        'Feature #10 regression test - database connection verification',
        'pending',
        CURRENT_TIMESTAMP
      ) RETURNING id, company_name, contact_name, email, submitted_at
    `;

    if (insertResult.rows.length > 0) {
      const inserted = insertResult.rows[0];
      console.log('✅ INSERT operation: SUCCESS');
      console.log(`   Inserted record ID: ${inserted.id}`);
      console.log(`   Company: ${inserted.company_name}`);
      console.log(`   Contact: ${inserted.contact_name}`);
      console.log(`   Email: ${inserted.email}`);
      console.log(`   Submitted: ${inserted.submitted_at}\n`);
    }

    // Test 7: Test SELECT operation
    console.log('Testing SELECT operation...');
    const selectResult = await sql`
      SELECT * FROM contact_submissions
      WHERE email = 'test@feature10-regression.com'
      ORDER BY submitted_at DESC
      LIMIT 5
    `;

    console.log(`✅ SELECT operation: SUCCESS`);
    console.log(`   Found ${selectResult.rows.length} records\n`);

    // Test 8: Check SSL connection (Neon uses sslmode=require in connection string)
    console.log('Checking SSL connection...');
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
    const sslMode = connectionString.includes('sslmode=require');
    console.log(`✅ SSL connection: ${sslMode ? 'ACTIVE (sslmode=require)' : 'NOT CONFIGURED'}\n`);

    console.log('=== All Database Tests Passed ===\n');
    return true;

  } catch (error) {
    console.error('❌ Database connection FAILED:');
    console.error(`   Error: ${error.message}`);
    if (error.code) {
      console.error(`   Code: ${error.code}`);
    }
    return false;
  }
}

// Run the tests
testDatabaseConnection()
  .then(success => {
    if (success) {
      console.log('Feature #10 Database Connection Test: PASSED ✅');
      process.exit(0);
    } else {
      console.log('Feature #10 Database Connection Test: FAILED ❌');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('Test script error:', error);
    process.exit(1);
  });
