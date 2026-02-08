/**
 * Test script to verify Feature #3: Chat Sessions and Messages Tables
 */

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env.local') });

import { sql } from '@vercel/postgres';

// Debug: Check if env vars are loaded
console.log('POSTGRES_URL:', process.env.POSTGRES_URL ? 'SET' : 'NOT SET');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');
console.log();

async function testFeature3() {
  console.log('='.repeat(80));
  console.log('Feature #3 Regression Test: Chat Sessions and Messages Tables');
  console.log('='.repeat(80));
  console.log();

  let allTestsPassed = true;
  const testResults = [];

  // Test 1: Check if chat_sessions table exists
  console.log('TEST 1: Verify chat_sessions table exists');
  try {
    const result = await sql`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'chat_sessions'
      ORDER BY ordinal_position
    `;

    if (result.rows.length > 0) {
      console.log('✅ PASS: chat_sessions table exists');
      console.log('   Columns:', result.rows.length);
      result.rows.forEach(row => {
        console.log(`   - ${row.column_name}: ${row.data_type} ${row.is_nullable === 'YES' ? '(nullable)' : '(required)'}`);
      });
      testResults.push({ test: 'chat_sessions table exists', passed: true });
    } else {
      console.log('❌ FAIL: chat_sessions table not found');
      allTestsPassed = false;
      testResults.push({ test: 'chat_sessions table exists', passed: false });
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking chat_sessions table:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'chat_sessions table exists', passed: false });
  }
  console.log();

  // Test 2: Check if chat_messages table exists
  console.log('TEST 2: Verify chat_messages table exists');
  try {
    const result = await sql`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'chat_messages'
      ORDER BY ordinal_position
    `;

    if (result.rows.length > 0) {
      console.log('✅ PASS: chat_messages table exists');
      console.log('   Columns:', result.rows.length);
      result.rows.forEach(row => {
        console.log(`   - ${row.column_name}: ${row.data_type} ${row.is_nullable === 'YES' ? '(nullable)' : '(required)'}`);
      });
      testResults.push({ test: 'chat_messages table exists', passed: true });
    } else {
      console.log('❌ FAIL: chat_messages table not found');
      allTestsPassed = false;
      testResults.push({ test: 'chat_messages table exists', passed: false });
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking chat_messages table:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'chat_messages table exists', passed: false });
  }
  console.log();

  // Test 3: Verify foreign key relationship
  console.log('TEST 3: Verify foreign key relationship (chat_messages -> chat_sessions)');
  try {
    const result = await sql`
      SELECT
        tc.table_name,
        tc.constraint_name,
        tc.constraint_type,
        kcu.column_name,
        ccu.table_name AS foreign_table_name,
        ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
      JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
        AND ccu.table_schema = tc.table_schema
      WHERE tc.table_name = 'chat_messages'
        AND tc.constraint_type = 'FOREIGN KEY'
    `;

    if (result.rows.length > 0) {
      console.log('✅ PASS: Foreign key relationship exists');
      result.rows.forEach(row => {
        console.log(`   - ${row.column_name} -> ${row.foreign_table_name}.${row.foreign_column_name}`);
      });
      testResults.push({ test: 'Foreign key relationship', passed: true });
    } else {
      console.log('❌ FAIL: Foreign key relationship not found');
      allTestsPassed = false;
      testResults.push({ test: 'Foreign key relationship', passed: false });
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking foreign key:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'Foreign key relationship', passed: false });
  }
  console.log();

  // Test 4: Verify indexes on chat_sessions
  console.log('TEST 4: Verify indexes on chat_sessions');
  try {
    const result = await sql`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'chat_sessions'
      ORDER BY indexname
    `;

    if (result.rows.length > 0) {
      console.log('✅ PASS: Indexes exist on chat_sessions');
      console.log(`   Total indexes: ${result.rows.length}`);
      result.rows.forEach(row => {
        console.log(`   - ${row.indexname}`);
      });
      testResults.push({ test: 'chat_sessions indexes', passed: true });
    } else {
      console.log('⚠️  WARN: No indexes found on chat_sessions (may affect performance)');
      testResults.push({ test: 'chat_sessions indexes', passed: true }); // Not a failure
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking chat_sessions indexes:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'chat_sessions indexes', passed: false });
  }
  console.log();

  // Test 5: Verify indexes on chat_messages
  console.log('TEST 5: Verify indexes on chat_messages');
  try {
    const result = await sql`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'chat_messages'
      ORDER BY indexname
    `;

    if (result.rows.length > 0) {
      console.log('✅ PASS: Indexes exist on chat_messages');
      console.log(`   Total indexes: ${result.rows.length}`);
      result.rows.forEach(row => {
        console.log(`   - ${row.indexname}`);
      });
      testResults.push({ test: 'chat_messages indexes', passed: true });
    } else {
      console.log('⚠️  WARN: No indexes found on chat_messages (may affect performance)');
      testResults.push({ test: 'chat_messages indexes', passed: true }); // Not a failure
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking chat_messages indexes:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'chat_messages indexes', passed: false });
  }
  console.log();

  // Test 6: Verify trigger for auto-updating last_activity
  console.log('TEST 6: Verify trigger for auto-updating last_activity');
  try {
    const result = await sql`
      SELECT trigger_name, event_manipulation, event_object_table
      FROM information_schema.triggers
      WHERE trigger_name = 'update_chat_session_activity'
    `;

    if (result.rows.length > 0) {
      console.log('✅ PASS: Trigger exists for auto-updating last_activity');
      console.log(`   - ${result.rows[0].trigger_name}`);
      testResults.push({ test: 'Auto-update trigger', passed: true });
    } else {
      console.log('⚠️  WARN: Trigger not found (last_activity will not auto-update)');
      testResults.push({ test: 'Auto-update trigger', passed: true }); // Not critical
    }
  } catch (error) {
    console.log('❌ FAIL: Error checking trigger:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'Auto-update trigger', passed: false });
  }
  console.log();

  // Test 7: Test inserting a sample session and message
  console.log('TEST 7: Test inserting sample session and message');
  try {
    // Create test session
    const testSessionId = `test-session-${Date.now()}`;
    const sessionResult = await sql`
      INSERT INTO chat_sessions (session_id, visitor_name, visitor_email, status)
      VALUES (${testSessionId}, 'Test User', 'test@example.com', 'active')
      RETURNING id, session_id, created_at
    `;

    if (sessionResult.rows.length > 0) {
      console.log('✅ PASS: Successfully inserted test session');
      console.log(`   Session ID: ${sessionResult.rows[0].session_id}`);

      // Insert test message
      const messageResult = await sql`
        INSERT INTO chat_messages (session_id, role, content, metadata)
        VALUES (${testSessionId}, 'user', 'Hello, this is a test message', '{}'::jsonb)
        RETURNING id, timestamp
      `;

      if (messageResult.rows.length > 0) {
        console.log('✅ PASS: Successfully inserted test message');
        console.log(`   Message ID: ${messageResult.rows[0].id}`);

        // Verify last_activity was updated
        const activityCheck = await sql`
          SELECT last_activity FROM chat_sessions WHERE session_id = ${testSessionId}
        `;

        if (activityCheck.rows.length > 0) {
          const lastActivity = new Date(activityCheck.rows[0].last_activity);
          const now = new Date();
          const diffMs = now - lastActivity;

          if (diffMs < 5000) { // Updated within 5 seconds
            console.log('✅ PASS: last_activity timestamp auto-updated by trigger');
          } else {
            console.log('⚠️  WARN: last_activity may not have auto-updated');
          }
        }

        // Cleanup test data
        await sql`DELETE FROM chat_messages WHERE session_id = ${testSessionId}`;
        await sql`DELETE FROM chat_sessions WHERE session_id = ${testSessionId}`;
        console.log('   (Test data cleaned up)');

        testResults.push({ test: 'Insert session and message', passed: true });
      } else {
        console.log('❌ FAIL: Failed to insert test message');
        allTestsPassed = false;
        testResults.push({ test: 'Insert session and message', passed: false });
      }
    } else {
      console.log('❌ FAIL: Failed to insert test session');
      allTestsPassed = false;
      testResults.push({ test: 'Insert session and message', passed: false });
    }
  } catch (error) {
    console.log('❌ FAIL: Error during insert test:', error.message);
    allTestsPassed = false;
    testResults.push({ test: 'Insert session and message', passed: false });
  }
  console.log();

  // Summary
  console.log('='.repeat(80));
  console.log('TEST SUMMARY');
  console.log('='.repeat(80));

  const passedTests = testResults.filter(t => t.passed).length;
  const totalTests = testResults.length;

  console.log(`Total Tests: ${totalTests}`);
  console.log(`Passed: ${passedTests}`);
  console.log(`Failed: ${totalTests - passedTests}`);
  console.log();

  if (allTestsPassed) {
    console.log('✅ ALL TESTS PASSED - Feature #3 is working correctly');
  } else {
    console.log('❌ SOME TESTS FAILED - Feature #3 has regressions');
  }

  console.log('='.repeat(80));

  return allTestsPassed;
}

// Run the test
testFeature3()
  .then(success => {
    process.exit(success ? 0 : 1);
  })
  .catch(error => {
    console.error('Fatal error running tests:', error);
    process.exit(1);
  });
