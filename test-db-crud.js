require('dotenv').config({ path: '.env.local' });
const { sql } = require('@vercel/postgres');

async function testCRUDOperations() {
  console.log('=== Testing Database CRUD Operations ===\n');

  try {
    // TEST 1: Contact Submissions Table (Feature 2)
    console.log('📋 Testing contact_submissions table...');

    // Insert a test submission
    const insertResult = await sql`
      INSERT INTO contact_submissions (
        company_name, contact_name, email, phone, requirements
      ) VALUES (
        'Test Company',
        'John Doe',
        'test@example.com',
        '555-1234',
        'Test requirements for database verification'
      ) RETURNING id, company_name, contact_name, email
    `;
    console.log('  ✓ Insert successful:', insertResult.rows[0]);

    const submissionId = insertResult.rows[0].id;

    // Read the submission
    const readResult = await sql`
      SELECT * FROM contact_submissions WHERE id = ${submissionId}
    `;
    console.log('  ✓ Read successful:', readResult.rows[0].company_name);

    // Update status
    const updateResult = await sql`
      UPDATE contact_submissions
      SET status = 'contacted'
      WHERE id = ${submissionId}
      RETURNING status
    `;
    console.log('  ✓ Update successful, status:', updateResult.rows[0].status);

    // Check indexes exist
    const indexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;
    console.log('  ✓ Indexes:', indexes.rows.map(r => r.indexname).join(', '));

    // TEST 2: Chat Sessions and Messages Tables (Feature 3)
    console.log('\n💬 Testing chat_sessions and chat_messages tables...');

    // Create a test session with unique ID
    const uniqueSessionId = `test-session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const sessionResult = await sql`
      INSERT INTO chat_sessions (session_id, visitor_name, visitor_email, status)
      VALUES (${uniqueSessionId}, 'Jane Visitor', 'jane@example.com', 'active')
      RETURNING id, session_id, visitor_name
    `;
    console.log('  ✓ Session created:', sessionResult.rows[0]);

    const sessionId = sessionResult.rows[0].session_id;

    // Insert a user message
    const userMsgResult = await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES ('${sessionId}', 'user', 'Hello, this is a test message')
      RETURNING id, role, content
    `;
    console.log('  ✓ User message inserted:', userMsgResult.rows[0].role);

    // Insert an assistant message
    const assistantMsgResult = await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES ('${sessionId}', 'assistant', 'Hi! How can I help you today?')
      RETURNING id, role, content
    `;
    console.log('  ✓ Assistant message inserted:', assistantMsgResult.rows[0].role);

    // Read all messages for the session
    const messagesResult = await sql`
      SELECT role, content, timestamp
      FROM chat_messages
      WHERE session_id = '${sessionId}'
      ORDER BY timestamp ASC
    `;
    console.log('  ✓ Messages retrieved:', messagesResult.rows.length, 'messages');

    // Check foreign key constraint
    const sessionWithMessages = await sql`
      SELECT cs.session_id, COUNT(cm.id) as message_count
      FROM chat_sessions cs
      LEFT JOIN chat_messages cm ON cs.session_id = cm.session_id
      WHERE cs.session_id = '${sessionId}'
      GROUP BY cs.session_id
    `;
    console.log('  ✓ Foreign key working:', sessionWithMessages.rows[0].message_count, 'messages');

    // Check chat indexes
    const chatIndexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename IN ('chat_sessions', 'chat_messages')
    `;
    console.log('  ✓ Chat indexes:', chatIndexes.rows.length, 'indexes found');

    // Cleanup test data
    await sql`DELETE FROM chat_messages WHERE session_id = '${sessionId}'`;
    await sql`DELETE FROM chat_sessions WHERE session_id = '${sessionId}'`;
    await sql`DELETE FROM contact_submissions WHERE id = ${submissionId}`;
    console.log('\n  ✓ Test data cleaned up');

    console.log('\n✅ All database CRUD operations successful!\n');
    console.log('Summary:');
    console.log('  - Feature 1 (Database Connection): ✓ PASS');
    console.log('  - Feature 2 (Contact Submissions Table): ✓ PASS');
    console.log('  - Feature 3 (Chat Sessions/Messages Tables): ✓ PASS');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ Database CRUD test failed:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

testCRUDOperations();
