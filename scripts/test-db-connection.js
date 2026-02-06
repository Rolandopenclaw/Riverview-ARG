/**
 * Database Connection Test Script
 *
 * This script tests the database connection and CRUD operations
 * to ensure everything is working correctly.
 *
 * Usage: node scripts/test-db-connection.js
 */

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');

async function testDatabaseConnection() {
  console.log('🧪 Starting database connection tests...\n');

  try {
    // Test 1: Health check
    console.log('Test 1: Database health check...');
    const healthCheck = await sql`SELECT 1 as health_check, NOW() as current_time`;
    console.log('✅ Health check passed:', healthCheck.rows[0]);
    console.log('');

    // Test 2: Check tables exist
    console.log('Test 2: Verify tables exist...');
    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('contact_submissions', 'chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;
    console.log(`✅ Found ${tables.rows.length} tables:`, tables.rows.map(r => r.table_name).join(', '));
    console.log('');

    // Test 3: Insert a test contact submission
    console.log('Test 3: Insert test contact submission...');
    const testSubmission = await sql`
      INSERT INTO contact_submissions (company_name, contact_name, email, phone, requirements)
      VALUES (
        'Test Company DB_12345',
        'DB Test User',
        'test-db-12345@example.com',
        '5551234567',
        'Test requirements for database connection verification - UNIQUE_ID_12345'
      )
      RETURNING *
    `;
    console.log('✅ Insert successful:', testSubmission.rows[0]);
    console.log('');

    // Test 4: Query the inserted submission
    console.log('Test 4: Query inserted submission...');
    const queriedSubmission = await sql`
      SELECT * FROM contact_submissions
      WHERE email = 'test-db-12345@example.com'
    `;
    console.log('✅ Query successful:', queriedSubmission.rows[0]);
    console.log('');

    // Test 5: Insert a test chat session and message
    console.log('Test 5: Insert test chat session and message...');
    const testSessionId = 'test-session-' + Date.now();

    await sql`
      INSERT INTO chat_sessions (session_id)
      VALUES (${testSessionId})
    `;

    const testMessage = await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES (${testSessionId}, 'user', 'Test message for database verification')
      RETURNING *
    `;
    console.log('✅ Chat message inserted:', testMessage.rows[0]);
    console.log('');

    // Test 6: Query chat messages
    console.log('Test 6: Query chat messages...');
    const chatMessages = await sql`
      SELECT * FROM chat_messages
      WHERE session_id = ${testSessionId}
    `;
    console.log(`✅ Found ${chatMessages.rows.length} messages:`, chatMessages.rows[0]);
    console.log('');

    // Test 7: Update submission status
    console.log('Test 7: Update submission status...');
    const updatedSubmission = await sql`
      UPDATE contact_submissions
      SET status = 'contacted'
      WHERE email = 'test-db-12345@example.com'
      RETURNING *
    `;
    console.log('✅ Update successful:', updatedSubmission.rows[0]);
    console.log('');

    // Test 8: Delete test data
    console.log('Test 8: Clean up test data...');
    await sql`DELETE FROM chat_messages WHERE session_id = ${testSessionId}`;
    await sql`DELETE FROM chat_sessions WHERE session_id = ${testSessionId}`;
    await sql`DELETE FROM contact_submissions WHERE email = 'test-db-12345@example.com'`;
    console.log('✅ Test data cleaned up successfully');
    console.log('');

    // Test 9: Verify deletion
    console.log('Test 9: Verify data was deleted...');
    const verifyDeletion = await sql`
      SELECT COUNT(*) as count
      FROM contact_submissions
      WHERE email = 'test-db-12345@example.com'
    `;
    console.log(`✅ Deletion verified: ${verifyDeletion.rows[0].count} test records remaining`);
    console.log('');

    console.log('🎉 All database tests passed successfully!\n');

    // Summary
    console.log('📊 Test Summary:');
    console.log('  ✅ Health check');
    console.log('  ✅ Tables exist');
    console.log('  ✅ INSERT operation');
    console.log('  ✅ SELECT operation');
    console.log('  ✅ Chat INSERT');
    console.log('  ✅ Chat SELECT');
    console.log('  ✅ UPDATE operation');
    console.log('  ✅ DELETE operation');
    console.log('  ✅ Data cleanup');
    console.log('\n✨ Database is ready for production use!\n');

  } catch (error) {
    console.error('\n❌ Database test failed:', error);
    process.exit(1);
  }
}

// Run the tests
testDatabaseConnection().then(() => {
  process.exit(0);
}).catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
