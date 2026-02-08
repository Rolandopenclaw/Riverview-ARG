/**
 * Test Feature #3: Chat Sessions and Messages Tables
 *
 * Verification Steps:
 * 1. Create chat_sessions table (id, session_id, created_at, last_activity)
 * 2. Create chat_messages table (id, session_id, role, content, timestamp)
 * 3. Add foreign key relationship between messages and sessions
 * 4. Create indexes for session lookups and queries
 * 5. Write SQL migration scripts for both tables
 */

const fs = require('fs');
const path = require('path');

// Load environment variables
const envFile = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf-8');
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^#][^=]+)=(.*)$/);
  if (match) {
    const [, key, value] = match;
    const cleanValue = value.replace(/^"|"$/g, '').replace(/^'|"$/g, '');
    process.env[key] = cleanValue;
  }
});

const { sql } = require('@vercel/postgres');

async function testFeature3() {
  console.log('=== Feature #3: Chat Sessions and Messages Tables Verification ===\n');

  try {
    // Step 1: Verify chat_sessions table
    console.log('Step 1: Verify chat_sessions table structure');
    const sessionsColumns = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'chat_sessions'
      ORDER BY ordinal_position
    `;

    const requiredSessionColumns = ['id', 'session_id', 'created_at', 'last_activity'];
    const missingSessionCols = requiredSessionColumns.filter(col =>
      !sessionsColumns.rows.find(c => c.column_name === col)
    );

    if (missingSessionCols.length > 0) {
      console.log(`   ✗ chat_sessions missing columns: ${missingSessionCols.join(', ')}`);
      return false;
    }

    console.log(`   ✓ chat_sessions table exists with ${sessionsColumns.rows.length} columns`);
    sessionsColumns.rows.forEach(col => {
      console.log(`     - ${col.column_name}: ${col.data_type}`);
    });
    console.log('');

    // Step 2: Verify chat_messages table
    console.log('Step 2: Verify chat_messages table structure');
    const messagesColumns = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'chat_messages'
      ORDER BY ordinal_position
    `;

    const requiredMessageColumns = ['id', 'session_id', 'role', 'content', 'timestamp'];
    const missingMessageCols = requiredMessageColumns.filter(col =>
      !messagesColumns.rows.find(c => c.column_name === col)
    );

    if (missingMessageCols.length > 0) {
      console.log(`   ✗ chat_messages missing columns: ${missingMessageCols.join(', ')}`);
      return false;
    }

    console.log(`   ✓ chat_messages table exists with ${messagesColumns.rows.length} columns`);
    messagesColumns.rows.forEach(col => {
      console.log(`     - ${col.column_name}: ${col.data_type}`);
    });
    console.log('');

    // Step 3: Verify foreign key relationship
    console.log('Step 3: Verify foreign key relationship between messages and sessions');
    const foreignKeys = await sql`
      SELECT
        tc.constraint_name,
        kcu.column_name,
        ccu.table_name AS foreign_table_name,
        ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY'
        AND tc.table_name = 'chat_messages'
    `;

    if (foreignKeys.rows.length === 0) {
      console.log('   ✗ Foreign key constraint: MISSING');
      return false;
    }

    console.log('   ✓ Foreign key constraint exists:');
    foreignKeys.rows.forEach(fk => {
      console.log(`     ${fk.column_name} -> ${fk.foreign_table_name}.${fk.foreign_column_name}`);
    });

    // Check for CASCADE DELETE
    const fkDeleteRule = await sql`
      SELECT
          rc.delete_rule
      FROM information_schema.referential_constraints rc
      JOIN information_schema.table_constraints tc
          ON rc.constraint_name = tc.constraint_name
      WHERE tc.table_name = 'chat_messages'
        AND rc.constraint_name = tc.constraint_name
    `;

    if (fkDeleteRule.rows.length > 0) {
      console.log(`     ON DELETE: ${fkDeleteRule.rows[0].delete_rule}`);
    }
    console.log('');

    // Step 4: Verify indexes
    console.log('Step 4: Verify indexes for session lookups and queries');

    const sessionIndexes = await sql`
      SELECT indexname FROM pg_indexes
      WHERE tablename = 'chat_sessions'
    `;
    console.log(`   ✓ chat_sessions indexes: ${sessionIndexes.rows.length} total`);
    sessionIndexes.rows.forEach(idx => {
      console.log(`     - ${idx.indexname}`);
    });

    const messageIndexes = await sql`
      SELECT indexname FROM pg_indexes
      WHERE tablename = 'chat_messages'
    `;
    console.log(`   ✓ chat_messages indexes: ${messageIndexes.rows.length} total`);
    messageIndexes.rows.forEach(idx => {
      console.log(`     - ${idx.indexname}`);
    });

    // Check for critical indexes
    const hasSessionIdIndex = sessionIndexes.rows.some(idx =>
      idx.indexname.includes('session_id')
    );
    const hasMessageSessionIdIndex = messageIndexes.rows.some(idx =>
      idx.indexname.includes('session_id')
    );

    if (!hasSessionIdIndex) {
      console.log('   ⚠️  Missing index on chat_sessions.session_id');
    }
    if (!hasMessageSessionIdIndex) {
      console.log('   ⚠️  Missing index on chat_messages.session_id');
    }
    console.log('');

    // Step 5: Verify migration scripts
    console.log('Step 5: Verify SQL migration scripts exist');
    const migrations = [
      'migrations/002_create_chat_tables.sql',
      'migrations/003_enhance_chat_tables.sql'
    ];

    let allMigrationsExist = true;
    migrations.forEach(migration => {
      const migrationPath = path.join(__dirname, migration);
      const exists = fs.existsSync(migrationPath);
      console.log(`   ${exists ? '✓' : '✗'} ${migration}: ${exists ? 'EXISTS' : 'MISSING'}`);
      if (!exists) allMigrationsExist = false;
    });

    if (!allMigrationsExist) {
      console.log('\n❌ FAILED: Some migration scripts missing');
      return false;
    }
    console.log('');

    // Step 6: Verify triggers
    console.log('Step 6: Verify triggers for auto-updating last_activity');
    const triggers = await sql`
      SELECT tgname FROM pg_trigger
      WHERE tgrelid = 'chat_messages'::regclass
        AND tgname LIKE '%activity%'
    `;

    if (triggers.rows.length > 0) {
      console.log(`   ✓ Auto-update trigger: ${triggers.rows[0].tgname}`);
    } else {
      console.log('   ⚠️  No auto-update trigger found (optional enhancement)');
    }
    console.log('');

    // Functional testing
    console.log('Step 7: Functional testing of chat tables');

    // Test creating a session
    const testSessionId = 'test-session-' + Date.now();
    const sessionResult = await sql`
      INSERT INTO chat_sessions (session_id, status)
      VALUES (${testSessionId}, 'active')
      RETURNING id, session_id, created_at, last_activity
    `;
    console.log(`   ✓ Session created: ID ${sessionResult.rows[0].id}`);

    // Test creating messages
    const msg1 = await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES (${testSessionId}, 'user', 'Hello, this is a test message')
      RETURNING id, timestamp
    `;
    console.log(`   ✓ User message created: ID ${msg1.rows[0].id}`);

    const msg2 = await sql`
      INSERT INTO chat_messages (session_id, role, content)
      VALUES (${testSessionId}, 'assistant', 'Hello! How can I help you?')
      RETURNING id, timestamp
    `;
    console.log(`   ✓ Assistant message created: ID ${msg2.rows[0].id}`);

    // Verify last_activity was updated
    const sessionCheck = await sql`
      SELECT last_activity FROM chat_sessions
      WHERE session_id = ${testSessionId}
    `;

    const sessionCreated = new Date(sessionResult.rows[0].last_activity);
    const sessionUpdated = new Date(sessionCheck.rows[0].last_activity);

    if (sessionUpdated > sessionCreated) {
      console.log('   ✓ last_activity auto-updates when messages added');
    } else {
      console.log('   ⚠️  last_activity trigger may not be working');
    }

    // Test foreign key constraint (prevent orphaned messages)
    let fkTestPassed = false;
    try {
      await sql`
        INSERT INTO chat_messages (session_id, role, content)
        VALUES ('nonexistent-session-id', 'user', 'Orphaned message')
      `;
    } catch (error) {
      if (error.message.includes('foreign key') || error.message.includes('violates')) {
        console.log('   ✓ Foreign key constraint: PREVENTS orphaned messages');
        fkTestPassed = true;
      }
    }

    if (!fkTestPassed) {
      console.log('   ✗ Foreign key constraint: NOT WORKING');
      return false;
    }

    // Test querying messages by session
    const messages = await sql`
      SELECT role, content, timestamp
      FROM chat_messages
      WHERE session_id = ${testSessionId}
      ORDER BY timestamp ASC
    `;
    console.log(`   ✓ Query messages by session: Found ${messages.rows.length} messages`);

    // Cleanup
    await sql`DELETE FROM chat_messages WHERE session_id = ${testSessionId}`;
    await sql`DELETE FROM chat_sessions WHERE session_id = ${testSessionId}`;
    console.log('   ✓ Cleanup: Test records removed\n');

    console.log('=== Feature #3: ALL CHECKS PASSED ✅ ===\n');
    return true;

  } catch (error) {
    console.error('\n❌ Test FAILED:', error.message);
    console.error('Stack:', error.stack);
    return false;
  }
}

testFeature3()
  .then(success => {
    if (success) {
      console.log('Feature #3 Verification: PASSED ✅');
      process.exit(0);
    } else {
      console.log('Feature #3 Verification: FAILED ❌');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('Script error:', error);
    process.exit(1);
  });
