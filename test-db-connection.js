/**
 * Test script to verify PostgreSQL database connection
 * Feature #1 Regression Test
 */

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');

async function testDatabaseConnection() {
  console.log('=== Feature #1: Database Connection Test ===\n');

  // Test 1: Basic connection
  console.log('Test 1: Testing basic database connection...');
  try {
    const result = await sql`SELECT 1 as health_check`;
    if (result.rows.length > 0) {
      console.log('✅ PASS: Database connection successful');
      console.log('   Result:', result.rows[0]);
    } else {
      console.log('❌ FAIL: No rows returned');
      return false;
    }
  } catch (error) {
    console.log('❌ FAIL: Database connection failed');
    console.error('   Error:', error.message);
    return false;
  }

  // Test 2: Check if contact_submissions table exists
  console.log('\nTest 2: Checking contact_submissions table...');
  try {
    const result = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'contact_submissions'
      )
    `;
    if (result.rows[0].exists) {
      console.log('✅ PASS: contact_submissions table exists');

      // Test insert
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
          'Feature1_Regression_Test',
          'Regression Test Agent',
          'regression-test@feature1.com',
          '(555) 999-9999',
          'Testing Feature #1 database connection',
          'pending',
          CURRENT_TIMESTAMP
        ) RETURNING id, company_name, email
      `;
      console.log('✅ PASS: Insert successful, ID:', insertResult.rows[0].id);

      // Clean up test record
      await sql`DELETE FROM contact_submissions WHERE email = 'regression-test@feature1.com'`;
      console.log('✅ PASS: Test record cleaned up');
    } else {
      console.log('❌ FAIL: contact_submissions table does not exist');
      return false;
    }
  } catch (error) {
    console.log('❌ FAIL: contact_submissions table test failed');
    console.error('   Error:', error.message);
    return false;
  }

  // Test 3: Check if chat_sessions table exists
  console.log('\nTest 3: Checking chat_sessions table...');
  try {
    const result = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'chat_sessions'
      )
    `;
    if (result.rows[0].exists) {
      console.log('✅ PASS: chat_sessions table exists');

      // Test insert
      const insertResult = await sql`
        INSERT INTO chat_sessions (
          session_id,
          visitor_name,
          visitor_email,
          status
        ) VALUES (
          'feature1_test_session',
          'Test User',
          'test@example.com',
          'active'
        ) RETURNING id, session_id
      `;
      console.log('✅ PASS: Chat session insert successful, ID:', insertResult.rows[0].id);

      // Clean up
      await sql`DELETE FROM chat_sessions WHERE session_id = 'feature1_test_session'`;
      console.log('✅ PASS: Test session cleaned up');
    } else {
      console.log('❌ FAIL: chat_sessions table does not exist');
      return false;
    }
  } catch (error) {
    console.log('❌ FAIL: chat_sessions table test failed');
    console.error('   Error:', error.message);
    return false;
  }

  // Test 4: Check if chat_messages table exists
  console.log('\nTest 4: Checking chat_messages table...');
  try {
    const result = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'chat_messages'
      )
    `;
    if (result.rows[0].exists) {
      console.log('✅ PASS: chat_messages table exists');

      // Test insert
      const insertResult = await sql`
        INSERT INTO chat_messages (
          session_id,
          role,
          content,
          metadata
        ) VALUES (
          'feature1_test_session',
          'user',
          'Test message',
          '{}'
        ) RETURNING id, session_id, role
      `;
      console.log('✅ PASS: Chat message insert successful, ID:', insertResult.rows[0].id);

      // Clean up
      await sql`DELETE FROM chat_messages WHERE session_id = 'feature1_test_session'`;
      console.log('✅ PASS: Test message cleaned up');
    } else {
      console.log('❌ FAIL: chat_messages table does not exist');
      return false;
    }
  } catch (error) {
    console.log('❌ FAIL: chat_messages table test failed');
    console.error('   Error:', error.message);
    return false;
  }

  console.log('\n=== All Tests Passed ===\n');
  return true;
}

// Run tests
testDatabaseConnection()
  .then(success => {
    if (success) {
      console.log('✅ Feature #1 Database Configuration: PASSING');
      process.exit(0);
    } else {
      console.log('❌ Feature #1 Database Configuration: FAILING');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('❌ Test script error:', error);
    process.exit(1);
  });
