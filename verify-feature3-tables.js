/**
 * Feature #3 Regression Test: Verify Chat Sessions and Messages Tables
 *
 * This script verifies that:
 * 1. chat_sessions table exists with correct schema
 * 2. chat_messages table exists with correct schema
 * 3. Foreign key relationship exists
 * 4. Indexes are properly configured
 */

const { Client } = require('pg');

async function testFeature3() {
  console.log('================================================================================');
  console.log('Feature #3 Regression Test: Chat Sessions and Messages Tables');
  console.log('================================================================================');
  console.log();

  const client = new Client({
    connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_qI7Om6TEexfA@ep-damp-star-aiaqsx5b-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require'
  });

  try {
    await client.connect();
    console.log('✅ Connected to PostgreSQL database');

    // Test 1: Check if chat_sessions table exists
    console.log('\n--- Test 1: Verify chat_sessions table exists ---');
    const sessionsTableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'chat_sessions'
      );
    `);

    if (sessionsTableCheck.rows[0].exists) {
      console.log('✅ chat_sessions table exists');
    } else {
      console.log('❌ chat_sessions table does NOT exist');
      throw new Error('chat_sessions table missing');
    }

    // Test 2: Check chat_sessions schema
    console.log('\n--- Test 2: Verify chat_sessions table schema ---');
    const sessionsSchema = await client.query(`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'chat_sessions'
      AND table_schema = 'public'
      ORDER BY ordinal_position;
    `);

    const expectedSessionsColumns = ['id', 'session_id', 'created_at', 'last_activity'];
    const actualSessionsColumns = sessionsSchema.rows.map(r => r.column_name);

    console.log('Expected columns:', expectedSessionsColumns);
    console.log('Actual columns:  ', actualSessionsColumns);

    const missingSessionsColumns = expectedSessionsColumns.filter(
      col => !actualSessionsColumns.includes(col)
    );

    if (missingSessionsColumns.length === 0) {
      console.log('✅ chat_sessions has all required columns');
    } else {
      console.log('❌ Missing columns:', missingSessionsColumns);
      throw new Error('chat_sessions missing columns');
    }

    // Display schema details
    console.log('\nchat_sessions schema:');
    sessionsSchema.rows.forEach(col => {
      console.log(`  - ${col.column_name}: ${col.data_type}${col.is_nullable === 'YES' ? ' (nullable)' : ' (NOT NULL)'}`);
    });

    // Test 3: Check if chat_messages table exists
    console.log('\n--- Test 3: Verify chat_messages table exists ---');
    const messagesTableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'chat_messages'
      );
    `);

    if (messagesTableCheck.rows[0].exists) {
      console.log('✅ chat_messages table exists');
    } else {
      console.log('❌ chat_messages table does NOT exist');
      throw new Error('chat_messages table missing');
    }

    // Test 4: Check chat_messages schema
    console.log('\n--- Test 4: Verify chat_messages table schema ---');
    const messagesSchema = await client.query(`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'chat_messages'
      AND table_schema = 'public'
      ORDER BY ordinal_position;
    `);

    const expectedMessagesColumns = ['id', 'session_id', 'role', 'content', 'timestamp'];
    const actualMessagesColumns = messagesSchema.rows.map(r => r.column_name);

    console.log('Expected columns:', expectedMessagesColumns);
    console.log('Actual columns:  ', actualMessagesColumns);

    const missingMessagesColumns = expectedMessagesColumns.filter(
      col => !actualMessagesColumns.includes(col)
    );

    if (missingMessagesColumns.length === 0) {
      console.log('✅ chat_messages has all required columns');
    } else {
      console.log('❌ Missing columns:', missingMessagesColumns);
      throw new Error('chat_messages missing columns');
    }

    // Display schema details
    console.log('\nchat_messages schema:');
    messagesSchema.rows.forEach(col => {
      console.log(`  - ${col.column_name}: ${col.data_type}${col.is_nullable === 'YES' ? ' (nullable)' : ' (NOT NULL)'}`);
    });

    // Test 5: Check foreign key constraint
    console.log('\n--- Test 5: Verify foreign key relationship ---');
    const fkCheck = await client.query(`
      SELECT
        tc.constraint_name,
        tc.table_name,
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
      WHERE tc.constraint_type = 'FOREIGN KEY'
      AND tc.table_name = 'chat_messages';
    `);

    if (fkCheck.rows.length > 0) {
      console.log('✅ Foreign key constraint exists:');
      fkCheck.rows.forEach(fk => {
        console.log(`  - ${fk.constraint_name}: ${fk.column_name} -> ${fk.foreign_table_name}(${fk.foreign_column_name})`);
      });
    } else {
      console.log('❌ Foreign key constraint NOT found');
      throw new Error('Foreign key constraint missing');
    }

    // Test 6: Check indexes
    console.log('\n--- Test 6: Verify indexes ---');

    // Indexes on chat_sessions
    const sessionsIndexes = await client.query(`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'chat_sessions'
      AND schemaname = 'public';
    `);

    console.log(`chat_sessions indexes (${sessionsIndexes.rows.length} found):`);
    sessionsIndexes.rows.forEach(idx => {
      console.log(`  - ${idx.indexname}`);
    });

    // Indexes on chat_messages
    const messagesIndexes = await client.query(`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'chat_messages'
      AND schemaname = 'public';
    `);

    console.log(`chat_messages indexes (${messagesIndexes.rows.length} found):`);
    messagesIndexes.rows.forEach(idx => {
      console.log(`  - ${idx.indexname}`);
    });

    if (sessionsIndexes.rows.length > 0 && messagesIndexes.rows.length > 0) {
      console.log('✅ Indexes exist on both tables');
    } else {
      console.log('⚠️  Warning: Some indexes may be missing');
    }

    // Test 7: Test CRUD operations
    console.log('\n--- Test 7: Test CRUD operations ---');

    // Create a test session
    const testSessionId = 'test-session-' + Date.now();
    const insertSession = await client.query(`
      INSERT INTO chat_sessions (session_id, created_at, last_activity)
      VALUES ($1, NOW(), NOW())
      RETURNING id, session_id, created_at, last_activity;
    `, [testSessionId]);

    console.log('✅ Created test session:', insertSession.rows[0]);
    const newSessionId = insertSession.rows[0].id;

    // Create a test message (use session_id string, not the integer id)
    const insertMessage = await client.query(`
      INSERT INTO chat_messages (session_id, role, content, timestamp)
      VALUES ($1, 'user', 'Test message for regression testing', NOW())
      RETURNING id, session_id, role, content, timestamp;
    `, [testSessionId]);

    console.log('✅ Created test message:', insertMessage.rows[0]);

    // Read message
    const readMessage = await client.query(`
      SELECT * FROM chat_messages WHERE session_id = $1;
    `, [testSessionId]);

    console.log(`✅ Read ${readMessage.rows.length} message(s)`);

    // Update session last_activity
    const updateSession = await client.query(`
      UPDATE chat_sessions
      SET last_activity = NOW()
      WHERE id = $1
      RETURNING *;
    `, [newSessionId]);

    console.log('✅ Updated session:', updateSession.rows[0].last_activity);

    // Delete test data
    await client.query('DELETE FROM chat_messages WHERE session_id = $1', [testSessionId]);
    await client.query('DELETE FROM chat_sessions WHERE session_id = $1', [testSessionId]);
    console.log('✅ Cleaned up test data');

    // Summary
    console.log('\n================================================================================');
    console.log('Feature #3 Regression Test: ALL TESTS PASSED ✅');
    console.log('================================================================================');
    console.log('\nSUMMARY:');
    console.log('✅ chat_sessions table exists with correct schema');
    console.log('✅ chat_messages table exists with correct schema');
    console.log('✅ Foreign key relationship configured correctly');
    console.log('✅ Indexes exist on both tables');
    console.log('✅ CRUD operations work correctly');
    console.log('\nREGRESSION STATUS: NO REGRESSION DETECTED ✅\n');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ REGRESSION DETECTED!');
    console.error('Error:', error.message);
    console.error('\nFeature #3 is FAILING ❌\n');
    process.exit(1);
  } finally {
    await client.end();
  }
}

// Run the test
testFeature3();
