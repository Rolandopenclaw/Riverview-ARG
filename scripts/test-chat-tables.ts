/**
 * Test Suite for Chat Tables
 *
 * This script tests the chat_sessions and chat_messages tables functionality.
 * Run with: npx tsx scripts/test-chat-tables.ts
 */

import { config } from 'dotenv';
import { sql } from '@vercel/postgres';

// Load environment variables from .env.local
config({ path: '.env.local' });

interface TestResult {
  name: string;
  passed: boolean;
  message: string;
  duration: number;
}

const testResults: TestResult[] = [];

async function runTest(name: string, testFn: () => Promise<void>) {
  const start = Date.now();
  try {
    await testFn();
    const duration = Date.now() - start;
    testResults.push({ name, passed: true, message: '✅ PASSED', duration });
    console.log(`✅ ${name}`);
  } catch (error: any) {
    const duration = Date.now() - start;
    testResults.push({ name, passed: false, message: error.message, duration });
    console.log(`❌ ${name}`);
    console.log(`   Error: ${error.message}`);
  }
}

// Helper function to generate a unique session ID
function generateSessionId(): string {
  return `test_session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

// Helper function to clean up test data
async function cleanupTestData() {
  await sql`DELETE FROM chat_messages WHERE session_id IN (SELECT session_id FROM chat_sessions WHERE session_id LIKE 'test_session_%')`;
  await sql`DELETE FROM chat_sessions WHERE session_id LIKE 'test_session_%'`;
}

async function runTests() {
  console.log('🧪 Starting test suite for chat tables...\n');
  console.log('='.repeat(70));

  let testSessionId: string | null = null;
  let testSessionDbId: number | null = null;
  let testMessageId: number | null = null;

  // Test 1: Insert a new chat session
  await runTest('Insert new chat session', async () => {
    testSessionId = generateSessionId();
    const result = await sql`
      INSERT INTO chat_sessions (session_id, visitor_name, visitor_email, status)
      VALUES (${testSessionId}, 'John Doe', 'john@example.com', 'active')
      RETURNING id, session_id, created_at
    `;

    if (result.rows.length !== 1) {
      throw new Error('Expected 1 row to be inserted');
    }

    testSessionDbId = result.rows[0].id;
    console.log(`   Created session with DB ID: ${testSessionDbId}`);
  });

  // Test 2: Retrieve the session by session_id
  await runTest('Retrieve session by session_id', async () => {
    const result = await sql`
      SELECT * FROM chat_sessions WHERE session_id = ${testSessionId}
    `;

    if (result.rows.length !== 1) {
      throw new Error('Expected to retrieve 1 session');
    }

    const session = result.rows[0];
    if (session.visitor_name !== 'John Doe') {
      throw new Error('Visitor name mismatch');
    }
    if (session.status !== 'active') {
      throw new Error('Status mismatch');
    }
  });

  // Test 3: Insert a user message
  await runTest('Insert user message', async () => {
    const result = await sql`
      INSERT INTO chat_messages (session_id, role, content, metadata)
      VALUES (${testSessionId}, 'user', 'Hello, I need help with surplus funds.', '{}')
      RETURNING id, role, content
    `;

    if (result.rows.length !== 1) {
      throw new Error('Expected 1 message to be inserted');
    }

    testMessageId = result.rows[0].id;
    console.log(`   Created message with ID: ${testMessageId}`);
  });

  // Test 4: Verify last_activity was updated
  await runTest('Verify last_activity auto-updated', async () => {
    const result = await sql`
      SELECT last_activity > created_at as was_updated
      FROM chat_sessions
      WHERE session_id = ${testSessionId}
    `;

    if (result.rows.length !== 1 || !result.rows[0].was_updated) {
      throw new Error('last_activity should be updated after message insert');
    }
  });

  // Test 5: Insert an assistant message
  await runTest('Insert assistant message', async () => {
    const result = await sql`
      INSERT INTO chat_messages (session_id, role, content, metadata)
      VALUES (${testSessionId}, 'assistant', 'Hi! How can I help you today?', '{"sentiment": "neutral"}'::jsonb)
      RETURNING id, role, metadata
    `;

    if (result.rows.length !== 1) {
      throw new Error('Expected 1 message to be inserted');
    }

    if (result.rows[0].metadata.sentiment !== 'neutral') {
      throw new Error('Metadata not stored correctly');
    }
  });

  // Test 6: Retrieve all messages for a session
  await runTest('Retrieve all messages for session', async () => {
    const result = await sql`
      SELECT * FROM chat_messages
      WHERE session_id = ${testSessionId}
      ORDER BY timestamp ASC
    `;

    if (result.rows.length !== 2) {
      throw new Error(`Expected 2 messages, got ${result.rows.length}`);
    }

    if (result.rows[0].role !== 'user') {
      throw new Error('First message should be from user');
    }

    if (result.rows[1].role !== 'assistant') {
      throw new Error('Second message should be from assistant');
    }
  });

  // Test 7: Test email validation (should fail)
  await runTest('Email validation rejects invalid email', async () => {
    try {
      const invalidSessionId = generateSessionId();
      await sql`
        INSERT INTO chat_sessions (session_id, visitor_email)
        VALUES (${invalidSessionId}, 'invalid-email')
      `;
      throw new Error('Should have thrown an error for invalid email');
    } catch (error: any) {
      if (error.message.includes('email_format')) {
        // Expected error
        return;
      }
      throw error;
    }
  });

  // Test 8: Test empty content constraint (should fail)
  await runTest('Content validation rejects empty content', async () => {
    try {
      await sql`
        INSERT INTO chat_messages (session_id, role, content)
        VALUES (${testSessionId}, 'user', '')
      `;
      throw new Error('Should have thrown an error for empty content');
    } catch (error: any) {
      if (error.message.includes('content_not_empty')) {
        // Expected error
        return;
      }
      throw error;
    }
  });

  // Test 9: Test content max length constraint (should fail)
  await runTest('Content validation rejects excessive length', async () => {
    try {
      const longContent = 'x'.repeat(10001); // Exceeds 10,000 limit
      await sql`
        INSERT INTO chat_messages (session_id, role, content)
        VALUES (${testSessionId}, 'user', ${longContent})
      `;
      throw new Error('Should have thrown an error for content too long');
    } catch (error: any) {
      if (error.message.includes('content_max_length')) {
        // Expected error
        return;
      }
      throw error;
    }
  });

  // Test 10: Test foreign key constraint (should fail)
  await runTest('Foreign key constraint rejects invalid session_id', async () => {
    try {
      await sql`
        INSERT INTO chat_messages (session_id, role, content)
        VALUES (99999, 'user', 'This should fail')
      `;
      throw new Error('Should have thrown an error for invalid foreign key');
    } catch (error: any) {
      if (error.message.includes('foreign') || error.message.includes('chat_sessions')) {
        // Expected error
        return;
      }
      throw error;
    }
  });

  // Test 11: Update session status
  await runTest('Update session status', async () => {
    const result = await sql`
      UPDATE chat_sessions
      SET status = 'closed'
      WHERE session_id = ${testSessionId}
      RETURNING status
    `;

    if (result.rows.length !== 1 || result.rows[0].status !== 'closed') {
      throw new Error('Status not updated correctly');
    }
  });

  // Test 12: Query active sessions
  await runTest('Query active sessions', async () => {
    // Create another active session
    const activeSessionId = generateSessionId();
    await sql`
      INSERT INTO chat_sessions (session_id, status)
      VALUES (${activeSessionId}, 'active')
    `;

    const result = await sql`
      SELECT COUNT(*) as count FROM chat_sessions WHERE status = 'active'
    `;

    if (parseInt(result.rows[0].count) < 1) {
      throw new Error('Should have at least 1 active session');
    }
  });

  // Test 13: Query messages by role
  await runTest('Query messages by role', async () => {
    const result = await sql`
      SELECT COUNT(*) as count FROM chat_messages
      WHERE session_id = ${testSessionId} AND role = 'user'
    `;

    if (parseInt(result.rows[0].count) !== 1) {
      throw new Error('Should have exactly 1 user message');
    }
  });

  // Test 14: Test CASCADE DELETE (deleting session should delete messages)
  await runTest('CASCADE DELETE removes messages when session deleted', async () => {
    // Create a test session and message
    const cascadeSessionId = generateSessionId();
    await sql`
      INSERT INTO chat_sessions (session_id)
      VALUES (${cascadeSessionId})
    `;

    await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES (${cascadeSessionId}, 'user', 'Test message')
    `;

    // Delete the session
    await sql`DELETE FROM chat_sessions WHERE session_id = ${cascadeSessionId}`;

    // Verify messages are also deleted
    const result = await sql`
      SELECT COUNT(*) as count FROM chat_messages WHERE session_id = ${cascadeSessionId}
    `;

    if (parseInt(result.rows[0].count) !== 0) {
      throw new Error('Messages should be cascade deleted');
    }
  });

  // Test 15: Test index usage (performance check)
  await runTest('Index usage verification', async () => {
    // This test checks that indexes exist and are usable
    const indexesQuery = `
      SELECT indexname
      FROM pg_indexes
      WHERE tablename IN ('chat_sessions', 'chat_messages')
      AND schemaname = 'public'
    `;

    const result = await sql.query(indexesQuery);

    if (result.rows.length < 9) {
      throw new Error(`Expected at least 9 indexes, found ${result.rows.length}`);
    }

    console.log(`   Found ${result.rows.length} indexes`);
  });

  // Cleanup
  console.log('\n' + '-'.repeat(70));
  console.log('🧹 Cleaning up test data...');
  await cleanupTestData();
  console.log('✅ Cleanup complete');

  // Print summary
  console.log('\n' + '='.repeat(70));
  console.log('📊 TEST SUMMARY');
  console.log('='.repeat(70));

  const passed = testResults.filter(r => r.passed).length;
  const failed = testResults.filter(r => r.failed).length;
  const totalDuration = testResults.reduce((sum, r) => sum + r.duration, 0);

  console.log(`Total Tests: ${testResults.length}`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`⏱️  Total Duration: ${totalDuration}ms`);
  console.log('='.repeat(70));

  if (failed > 0) {
    console.log('\n❌ FAILED TESTS:');
    testResults.filter(r => !r.passed).forEach(r => {
      console.log(`   - ${r.name}: ${r.message}`);
    });
    process.exit(1);
  }

  console.log('\n🎉 ALL TESTS PASSED!');
  console.log('\nThe chat tables are ready for production use.');
  console.log('You can now:');
  console.log('  - Use the tables in your API routes');
  console.log('  - Implement chat widget functionality');
  console.log('  - Integrate with n8n for chat automation\n');

  process.exit(0);
}

// Run the tests
runTests().catch(error => {
  console.error('❌ Test suite failed:', error);
  process.exit(1);
});
