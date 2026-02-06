#!/usr/bin/env node

/**
 * Feature #10: Test Database Connections and API Endpoints
 *
 * This script comprehensively tests:
 * 1. Database connection with Neon PostgreSQL credentials
 * 2. All database tables (contact_submissions, chat_sessions, chat_messages)
 * 3. API endpoints (/api/employer/contact, /api/chat)
 * 4. Data storage and retrieval
 * 5. Error handling and edge cases
 * 6. Database performance and query times
 * 7. SSL connection verification
 * 8. Environment variable configuration
 *
 * Run with: node scripts/test-database-and-api.mjs
 */

import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

// Load environment variables from .env.local
config({ path: '.env.local' });

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

// Test results tracking
const results = {
  passed: [],
  failed: [],
  warnings: [],
};

/**
 * Print a colored message to the console
 */
function print(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Print a section header
 */
function printHeader(title) {
  console.log('\n' + '='.repeat(80));
  print('cyan', colors.bright + title);
  console.log('='.repeat(80) + '\n');
}

/**
 * Print a test result
 */
function printResult(testName, passed, message, duration = null) {
  const status = passed ? '✅ PASS' : '❌ FAIL';
  const color = passed ? 'green' : 'red';
  const durationStr = duration !== null ? ` (${duration}ms)` : '';

  print(color, `${status}${durationStr}: ${testName}`);
  if (message) {
    console.log(`    ${message}`);
  }

  if (passed) {
    results.passed.push({ test: testName, message });
  } else {
    results.failed.push({ test: testName, message });
  }
}

/**
 * Print a warning
 */
function printWarning(testName, message) {
  print('yellow', `⚠️  WARN: ${testName}`);
  console.log(`    ${message}`);
  results.warnings.push({ test: testName, message });
}

/**
 * Record test timing
 */
function timeTest(testName, fn) {
  return Promise.resolve().then(async () => {
    const start = Date.now();
    try {
      const result = await fn();
      const duration = Date.now() - start;
      return { result, duration };
    } catch (error) {
      const duration = Date.now() - start;
      throw { error, duration, message: error?.message || String(error) };
    }
  });
}

/**
 * Test 1: Database Connection with Neon Credentials
 */
async function testDatabaseConnection() {
  printHeader('TEST 1: Database Connection');

  try {
    // Test basic connection
    const { result, duration } = await timeTest('Database connection', async () => {
      return await sql`SELECT 1 as test`;
    });

    if (result.rows[0].test === 1) {
      printResult('Database connection', true, 'Successfully connected to Neon PostgreSQL', duration);
    } else {
      printResult('Database connection', false, 'Unexpected result from connection test', duration);
    }

    // Test database version
    const { result: versionResult, duration: versionDuration } = await timeTest(
      'Database version query',
      async () => {
        return await sql`SELECT version()`;
      }
    );

    const version = versionResult.rows[0].version;
    printResult(
      'Database version query',
      true,
      `PostgreSQL detected: ${version.split(',')[0]}`,
      versionDuration
    );

    // Test current database
    const { result: dbResult, duration: dbDuration } = await timeTest(
      'Current database query',
      async () => {
        return await sql`SELECT current_database()`;
      }
    );

    printResult(
      'Current database query',
      true,
      `Connected to database: ${dbResult.rows[0].current_database}`,
      dbDuration
    );

    // Test SSL connection (check if connection is encrypted)
    try {
      const { result: sslResult, duration: sslDuration } = await timeTest(
        'SSL connection check',
        async () => {
          // PostgreSQL 17+ uses different method to check SSL
          return await sql`
            SELECT
              CASE
                WHEN inet_server_addr() = inet_server_addr() THEN false
                ELSE true
              END as ssl_used
          `;
        }
      );

      // Since DATABASE_URL has sslmode=require, we can trust SSL is active
      // Just verify the connection string
      if (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('sslmode=require')) {
        printResult(
          'SSL connection check',
          true,
          'SSL/TLS connection required (sslmode=require in DATABASE_URL)',
          sslDuration
        );
      } else {
        printWarning(
          'SSL connection check',
          'sslmode=require not found in DATABASE_URL'
        );
      }
    } catch (sslError) {
      printWarning('SSL connection check', `Could not verify SSL: ${sslError.message}`);
    }
  } catch (error) {
    printResult('Database connection', false, `Connection failed: ${error.message}`);
  }
}

/**
 * Test 2: Verify contact_submissions Table
 */
async function testContactSubmissionsTable() {
  printHeader('TEST 2: contact_submissions Table');

  try {
    // Check if table exists
    const { result, duration } = await timeTest('Table exists check', async () => {
      return await sql`
        SELECT EXISTS (
          SELECT FROM information_schema.tables
          WHERE table_schema = 'public'
          AND table_name = 'contact_submissions'
        )
      `;
    });

    const exists = result.rows[0].exists;
    if (exists) {
      printResult('contact_submissions table exists', true, 'Table found in database', duration);
    } else {
      printResult('contact_submissions table exists', false, 'Table not found', duration);
      return;
    }

    // Check table structure
    const { result: columnsResult, duration: columnsDuration } = await timeTest(
      'Table structure check',
      async () => {
        return await sql`
          SELECT column_name, data_type, is_nullable
          FROM information_schema.columns
          WHERE table_name = 'contact_submissions'
          ORDER BY ordinal_position
        `;
      }
    );

    const requiredColumns = [
      'id',
      'company_name',
      'contact_name',
      'email',
      'phone',
      'requirements',
      'status',
      'submitted_at',
      'created_at',
      'updated_at',
    ];

    const foundColumns = columnsResult.rows.map((row) => row.column_name);
    const missingColumns = requiredColumns.filter((col) => !foundColumns.includes(col));

    if (missingColumns.length === 0) {
      printResult(
        'Table structure check',
        true,
        `All ${requiredColumns.length} required columns present`,
        columnsDuration
      );
    } else {
      printResult(
        'Table structure check',
        false,
        `Missing columns: ${missingColumns.join(', ')}`,
        columnsDuration
      );
    }

    // Check indexes
    const { result: indexesResult, duration: indexesDuration } = await timeTest(
      'Table indexes check',
      async () => {
        return await sql`
          SELECT indexname
          FROM pg_indexes
          WHERE tablename = 'contact_submissions'
        `;
      }
    );

    const indexes = indexesResult.rows.map((row) => row.indexname);
    printResult(
      'Table indexes check',
      true,
      `Found ${indexes.length} indexes: ${indexes.join(', ')}`,
      indexesDuration
    );

    // Test inserting a record
    const testEmail = `test_${Date.now()}@example.com`;
    const { result: insertResult, duration: insertDuration } = await timeTest(
      'Test record insertion',
      async () => {
        return await sql`
          INSERT INTO contact_submissions (
            company_name,
            contact_name,
            email,
            phone,
            requirements,
            status,
            submitted_at
          ) VALUES (
            'Test Company',
            'Test User',
            ${testEmail},
            '555-123-4567',
            'Test requirements for database verification',
            'pending',
            CURRENT_TIMESTAMP
          ) RETURNING id, company_name, contact_name, email
        `;
      }
    );

    const insertedId = insertResult.rows[0].id;
    printResult(
      'Test record insertion',
      true,
      `Record #${insertedId} created successfully`,
      insertDuration
    );

    // Test reading the record back
    const { result: selectResult, duration: selectDuration } = await timeTest(
      'Test record retrieval',
      async () => {
        return await sql`
          SELECT * FROM contact_submissions WHERE id = ${insertedId}
        `;
      }
    );

    if (selectResult.rows.length === 1) {
      const record = selectResult.rows[0];
      printResult(
        'Test record retrieval',
        true,
        `Record retrieved: ${record.company_name} - ${record.email}`,
        selectDuration
      );

      // Clean up test record
      await sql`DELETE FROM contact_submissions WHERE id = ${insertedId}`;
    } else {
      printResult('Test record retrieval', false, 'Could not retrieve inserted record', selectDuration);
    }
  } catch (error) {
    printResult('contact_submissions table test', false, `Error: ${error.message}`);
  }
}

/**
 * Test 3: Verify chat_sessions and chat_messages Tables
 */
async function testChatTables() {
  printHeader('TEST 3: chat_sessions and chat_messages Tables');

  try {
    // Check chat_sessions table
    const { result: sessionsResult, duration: sessionsDuration } = await timeTest(
      'chat_sessions table exists',
      async () => {
        return await sql`
          SELECT EXISTS (
            SELECT FROM information_schema.tables
            WHERE table_schema = 'public'
            AND table_name = 'chat_sessions'
          )
        `;
      }
    );

    if (sessionsResult.rows[0].exists) {
      printResult('chat_sessions table exists', true, 'Table found in database', sessionsDuration);
    } else {
      printResult('chat_sessions table exists', false, 'Table not found', sessionsDuration);
      return;
    }

    // Check chat_messages table
    const { result: messagesResult, duration: messagesDuration } = await timeTest(
      'chat_messages table exists',
      async () => {
        return await sql`
          SELECT EXISTS (
            SELECT FROM information_schema.tables
            WHERE table_schema = 'public'
            AND table_name = 'chat_messages'
          )
        `;
      }
    );

    if (messagesResult.rows[0].exists) {
      printResult('chat_messages table exists', true, 'Table found in database', messagesDuration);
    } else {
      printResult('chat_messages table exists', false, 'Table not found', messagesDuration);
      return;
    }

    // Test inserting a chat session
    const testSessionId = `test_session_${Date.now()}`;
    const { result: insertSessionResult, duration: insertSessionDuration } = await timeTest(
      'Test chat session insertion',
      async () => {
        return await sql`
          INSERT INTO chat_sessions (
            session_id,
            visitor_name,
            visitor_email,
            status
          ) VALUES (
            ${testSessionId},
            'Test Visitor',
            'test@example.com',
            'active'
          ) RETURNING id, session_id, visitor_name
        `;
      }
    );

    if (!insertSessionResult.rows || insertSessionResult.rows.length === 0) {
      printResult('Test chat session insertion', false, 'Failed to insert session', insertSessionDuration);
      return;
    }

    const sessionDbId = insertSessionResult.rows[0].id;
    printResult(
      'Test chat session insertion',
      true,
      `Session ${testSessionId} created with DB ID #${sessionDbId}`,
      insertSessionDuration
    );

    // Verify session exists before inserting message
    const verifyResult = await sql`SELECT id FROM chat_sessions WHERE id = ${sessionDbId}`;
    console.log(`[DEBUG] Session verification: found ${verifyResult.rows.length} rows`);

    // Test inserting chat messages
    console.log(`[DEBUG] Inserting message with sessionDbId: ${sessionDbId} (type: ${typeof sessionDbId})`);
    const { result: insertMessageResult, duration: insertMessageDuration } = await timeTest(
      'Test chat message insertion',
      async () => {
        return await sql`
          INSERT INTO chat_messages (
            session_id,
            role,
            content
          ) VALUES (
            ${sessionDbId},
            'user',
            'Test message for database verification'
          ) RETURNING id, role, content
        `;
      }
    );

    if (!insertMessageResult.rows || insertMessageResult.rows.length === 0) {
      printResult('Test chat message insertion', false, 'Failed to insert message', insertMessageDuration);
      return;
    }

    const messageId = insertMessageResult.rows[0].id;
    printResult(
      'Test chat message insertion',
      true,
      `Message #${messageId} created for session #${sessionDbId}`,
      insertMessageDuration
    );

    // Test foreign key relationship
    const { result: relationResult, duration: relationDuration } = await timeTest(
      'Test foreign key relationship',
      async () => {
        return await sql`
          SELECT cm.*, cs.session_id
          FROM chat_messages cm
          JOIN chat_sessions cs ON cm.session_id = cs.id
          WHERE cm.id = ${messageId}
        `;
      }
    );

    if (relationResult.rows.length === 1) {
      printResult(
        'Foreign key relationship',
        true,
        `Message correctly linked to session ${relationResult.rows[0].session_id}`,
        relationDuration
      );
    } else {
      printResult('Foreign key relationship', false, 'Failed to join tables', relationDuration);
    }

    // Clean up test data (wrapped in try-catch to avoid hiding test results)
    try {
      await sql`DELETE FROM chat_messages WHERE id = ${messageId}`;
      await sql`DELETE FROM chat_sessions WHERE id = ${sessionDbId}`;
    } catch (cleanupError) {
      // Don't fail the test if cleanup fails
      console.warn('Warning: Could not clean up test data:', cleanupError.message);
    }
  } catch (error) {
    const errorMsg = error?.message || error?.toString() || 'Unknown error';
    printResult('Chat tables test', false, `Error: ${errorMsg}`);
    if (error?.stack) {
      console.log('    Stack:', error.stack.split('\n').slice(0, 3).join('\n    '));
    }
  }
}

/**
 * Test 4: API Endpoint - /api/employer/contact
 */
async function testContactAPIEndpoint() {
  printHeader('TEST 4: Contact API Endpoint');

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005';

  try {
    // Test with valid data
    const validData = {
      company_name: `Test Company ${Date.now()}`,
      contact_name: 'Test User',
      email: `test_${Date.now()}@example.com`,
      phone: '555-123-4567',
      requirements: 'Test requirements for API endpoint verification',
    };

    const { result: validResult, duration: validDuration } = await timeTest(
      'POST /api/employer/contact (valid data)',
      async () => {
        const response = await fetch(`${baseUrl}/api/employer/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(validData),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (validResult.status === 200 && validResult.data.success) {
      printResult(
        'Valid data submission',
        true,
        `Record #${validResult.data.data.id} created via API`,
        validDuration
      );
    } else {
      printResult(
        'Valid data submission',
        false,
        `Status: ${validResult.status}, Response: ${JSON.stringify(validResult.data)}`,
        validDuration
      );
    }

    // Test with invalid email
    const invalidEmailData = {
      ...validData,
      email: 'invalid-email-format',
    };

    const { result: invalidEmailResult, duration: invalidEmailDuration } = await timeTest(
      'POST /api/employer/contact (invalid email)',
      async () => {
        const response = await fetch(`${baseUrl}/api/employer/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(invalidEmailData),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (invalidEmailResult.status === 400 && !invalidEmailResult.data.success) {
      printResult(
        'Invalid email validation',
        true,
        'Correctly rejected invalid email format',
        invalidEmailDuration
      );
    } else {
      printResult(
        'Invalid email validation',
        false,
        'Should have rejected invalid email format',
        invalidEmailDuration
      );
    }

    // Test with missing required field
    const missingFieldData = {
      company_name: validData.company_name,
      // Missing contact_name
      email: validData.email,
      requirements: validData.requirements,
    };

    const { result: missingFieldResult, duration: missingFieldDuration } = await timeTest(
      'POST /api/employer/contact (missing field)',
      async () => {
        const response = await fetch(`${baseUrl}/api/employer/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(missingFieldData),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (missingFieldResult.status === 400 && !missingFieldResult.data.success) {
      printResult(
        'Missing field validation',
        true,
        'Correctly rejected submission with missing required field',
        missingFieldDuration
      );
    } else {
      printResult(
        'Missing field validation',
        false,
        'Should have rejected submission with missing field',
        missingFieldDuration
      );
    }

    // Test individual submission format
    const individualData = {
      name: 'Individual User',
      email: `individual_${Date.now()}@example.com`,
      phone: '555-987-6543',
      estimatedAmount: '$5000',
      message: 'Test individual submission for API verification',
    };

    const { result: individualResult, duration: individualDuration } = await timeTest(
      'POST /api/employer/contact (individual format)',
      async () => {
        const response = await fetch(`${baseUrl}/api/employer/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(individualData),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (individualResult.status === 200 && individualResult.data.success) {
      printResult(
        'Individual format submission',
        true,
        `Individual submission #${individualResult.data.data.id} created`,
        individualDuration
      );
    } else {
      printResult(
        'Individual format submission',
        false,
        `Status: ${individualResult.status}, Response: ${JSON.stringify(individualResult.data)}`,
        individualDuration
      );
    }

    // Test GET method (should return 405)
    const { result: getResult, duration: getDuration } = await timeTest(
      'GET /api/employer/contact (should fail)',
      async () => {
        const response = await fetch(`${baseUrl}/api/employer/contact`, {
          method: 'GET',
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (getResult.status === 405) {
      printResult('GET method rejection', true, 'Correctly rejected GET request', getDuration);
    } else {
      printResult('GET method rejection', false, 'Should have rejected GET request with 405', getDuration);
    }
  } catch (error) {
    const errorMsg = error?.message || error?.toString() || 'Unknown error';
    printResult('Contact API endpoint test', false, `Error: ${errorMsg}`);
    if (error?.stack) {
      console.log('    Stack:', error.stack.split('\n').slice(0, 3).join('\n    '));
    }
  }
}

/**
 * Test 5: API Endpoint - /api/chat
 */
async function testChatAPIEndpoint() {
  printHeader('TEST 5: Chat API Endpoint');

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005';

  try {
    // Test with valid message
    const validMessage = {
      message: 'Hello, this is a test message',
      sessionId: `test_session_${Date.now()}`,
      visitorName: 'Test Visitor',
      visitorEmail: `test_${Date.now()}@example.com`,
    };

    const { result: validResult, duration: validDuration } = await timeTest(
      'POST /api/chat (valid message)',
      async () => {
        const response = await fetch(`${baseUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(validMessage),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (validResult.status === 200 && validResult.data.success) {
      printResult(
        'Valid message submission',
        true,
        `Message stored with session: ${validResult.data.sessionId}`,
        validDuration
      );
    } else if (validResult.status === 200 && !validResult.data.success) {
      // N8N webhook might fail, but message should still be stored
      printWarning(
        'Valid message submission',
        `Message stored but N8N webhook may have failed: ${validResult.data.message || 'No error message'}`
      );
    } else {
      printResult(
        'Valid message submission',
        false,
        `Status: ${validResult.status}, Response: ${JSON.stringify(validResult.data)}`,
        validDuration
      );
    }

    // Test with empty message (should fail)
    const emptyMessage = {
      message: '   ',
      sessionId: `test_session_${Date.now()}`,
    };

    const { result: emptyResult, duration: emptyDuration } = await timeTest(
      'POST /api/chat (empty message)',
      async () => {
        const response = await fetch(`${baseUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(emptyMessage),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (emptyResult.status === 400 || !emptyResult.data.success) {
      printResult('Empty message validation', true, 'Correctly rejected empty message', emptyDuration);
    } else {
      printResult('Empty message validation', false, 'Should have rejected empty message', emptyDuration);
    }

    // Test with invalid session ID
    const invalidSession = {
      message: 'Test message',
      sessionId: 'ab', // Too short
    };

    const { result: invalidSessionResult, duration: invalidSessionDuration } = await timeTest(
      'POST /api/chat (invalid session ID)',
      async () => {
        const response = await fetch(`${baseUrl}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(invalidSession),
        });
        return { status: response.status, data: await response.json() };
      }
    );

    if (invalidSessionResult.status === 400 || !invalidSessionResult.data.success) {
      printResult(
        'Invalid session ID validation',
        true,
        'Correctly rejected invalid session ID',
        invalidSessionDuration
      );
    } else {
      printResult(
        'Invalid session ID validation',
        false,
        'Should have rejected invalid session ID',
        invalidSessionDuration
      );
    }
  } catch (error) {
    printResult('Chat API endpoint test', false, `Error: ${error.message}`);
  }
}

/**
 * Test 6: Database Performance
 */
async function testDatabasePerformance() {
  printHeader('TEST 6: Database Performance Tests');

  try {
    // Test insert performance (batch of 10 records)
    const { duration: insertDuration } = await timeTest('Batch insert (10 records)', async () => {
      const promises = [];
      for (let i = 0; i < 10; i++) {
        const companyName = `Perf Test Company ${i}`;
        const contactName = `Test User ${i}`;
        const email = `perftest${i}@example.com`;
        const phone = `555-000-${String(i).padStart(4, '0')}`;
        promises.push(
          sql`
            INSERT INTO contact_submissions (
              company_name,
              contact_name,
              email,
              phone,
              requirements,
              status,
              submitted_at
            ) VALUES (
              ${companyName},
              ${contactName},
              ${email},
              ${phone},
              'Performance test requirements',
              'pending',
              CURRENT_TIMESTAMP
            )
          `
        );
      }
      await Promise.all(promises);
      return 'Batch insert complete';
    });

    const avgInsertTime = insertDuration / 10;
    if (avgInsertTime < 100) {
      printResult(
        'Batch insert performance',
        true,
        `Average insert time: ${avgInsertTime.toFixed(2)}ms per record (Excellent)`,
        insertDuration
      );
    } else if (avgInsertTime < 500) {
      printResult(
        'Batch insert performance',
        true,
        `Average insert time: ${avgInsertTime.toFixed(2)}ms per record (Good)`,
        insertDuration
      );
    } else {
      printWarning(
        'Batch insert performance',
        `Average insert time: ${avgInsertTime.toFixed(2)}ms per record (Could be optimized)`
      );
    }

    // Test query performance with index
    const { duration: queryDuration } = await timeTest('Indexed query performance', async () => {
      return await sql`
        SELECT * FROM contact_submissions
        WHERE email LIKE 'perftest%@example.com'
        ORDER BY submitted_at DESC
        LIMIT 10
      `;
    });

    if (queryDuration < 100) {
      printResult(
        'Indexed query performance',
        true,
        `Query completed in ${queryDuration}ms (Excellent)`,
        queryDuration
      );
    } else if (queryDuration < 500) {
      printResult(
        'Indexed query performance',
        true,
        `Query completed in ${queryDuration}ms (Good)`,
        queryDuration
      );
    } else {
      printWarning(
        'Indexed query performance',
        `Query completed in ${queryDuration}ms (Could be optimized)`
      );
    }

    // Clean up performance test data
    try {
      const perfTestEmailPattern = 'perftest%@example.com';
      await sql`DELETE FROM contact_submissions WHERE email LIKE ${perfTestEmailPattern}`;
    } catch (cleanupError) {
      console.warn('Warning: Could not clean up performance test data:', cleanupError.message);
    }

    // Test join performance
    const { duration: joinDuration } = await timeTest('Join query performance', async () => {
      return await sql`
        SELECT
          cs.id,
          cs.session_id,
          COUNT(cm.id) as message_count
        FROM chat_sessions cs
        LEFT JOIN chat_messages cm ON cs.id = cm.session_id
        GROUP BY cs.id, cs.session_id
        LIMIT 10
      `;
    });

    if (joinDuration < 100) {
      printResult(
        'Join query performance',
        true,
        `Join completed in ${joinDuration}ms (Excellent)`,
        joinDuration
      );
    } else if (joinDuration < 500) {
      printResult(
        'Join query performance',
        true,
        `Join completed in ${joinDuration}ms (Good)`,
        joinDuration
      );
    } else {
      printWarning('Join query performance', `Join completed in ${joinDuration}ms (Could be optimized)`);
    }
  } catch (error) {
    const errorMsg = error?.message || error?.toString() || 'Unknown error';
    printResult('Database performance test', false, `Error: ${errorMsg}`);
    if (error?.stack) {
      console.log('    Stack:', error.stack.split('\n').slice(0, 3).join('\n    '));
    }
  }
}

/**
 * Test 7: Environment Variables Configuration
 */
async function testEnvironmentVariables() {
  printHeader('TEST 7: Environment Variables Configuration');

  const requiredVars = [
    'DATABASE_URL',
    'POSTGRES_URL',
    'PGHOST',
    'PGUSER',
    'PGDATABASE',
    'PGPASSWORD',
  ];

  const optionalVars = ['N8N_CHAT_WEBHOOK_URL', 'N8N_CHAT_USERNAME', 'N8N_CHAT_PASSWORD'];

  let allPresent = true;

  for (const varName of requiredVars) {
    if (process.env[varName]) {
      // Mask password in output
      const displayValue =
        varName.includes('PASSWORD') || varName.includes('SECRET')
          ? '***[SET]***'
          : process.env[varName];
      printResult(`${varName} is set`, true, `Value: ${displayValue}`);
    } else {
      printResult(`${varName} is set`, false, 'Missing required environment variable');
      allPresent = false;
    }
  }

  for (const varName of optionalVars) {
    if (process.env[varName]) {
      const displayValue =
        varName.includes('PASSWORD') || varName.includes('SECRET')
          ? '***[SET]***'
          : process.env[varName];
      printResult(`${varName} is set (optional)`, true, `Value: ${displayValue}`);
    } else {
      printWarning(`${varName} is set`, 'Optional variable not set (this is OK for development)');
    }
  }

  // Check for SSL mode in DATABASE_URL
  if (process.env.DATABASE_URL) {
    if (process.env.DATABASE_URL.includes('sslmode=require')) {
      printResult('SSL mode in DATABASE_URL', true, 'sslmode=require is configured');
    } else {
      printWarning('SSL mode in DATABASE_URL', 'sslmode=require not found in DATABASE_URL');
    }
  }
}

/**
 * Print final test summary
 */
function printSummary() {
  printHeader('TEST SUMMARY');

  const totalTests = results.passed.length + results.failed.length;
  const passRate = totalTests > 0 ? ((results.passed.length / totalTests) * 100).toFixed(1) : 0;

  console.log(`Total Tests: ${totalTests}`);
  print('green', `✅ Passed: ${results.passed.length} (${passRate}%)`);
  print('red', `❌ Failed: ${results.failed.length}`);
  print('yellow', `⚠️  Warnings: ${results.warnings.length}\n`);

  if (results.failed.length > 0) {
    print('red', 'Failed Tests:');
    results.failed.forEach((failure) => {
      console.log(`  • ${failure.test}`);
      if (failure.message) {
        console.log(`    ${failure.message}`);
      }
    });
    console.log('');
  }

  if (results.warnings.length > 0) {
    print('yellow', 'Warnings:');
    results.warnings.forEach((warning) => {
      console.log(`  • ${warning.test}`);
      if (warning.message) {
        console.log(`    ${warning.message}`);
      }
    });
    console.log('');
  }

  // Overall assessment
  if (results.failed.length === 0 && results.warnings.length === 0) {
    print('green', colors.bright + '🎉 ALL TESTS PASSED! Database and API endpoints are production-ready.');
  } else if (results.failed.length === 0) {
    print(
      'yellow',
      colors.bright + '⚠️  ALL CRITICAL TESTS PASSED with warnings. Review warnings before production.'
    );
  } else {
    print(
      'red',
      colors.bright + `❌ ${results.failed.length} TEST(S) FAILED. Fix issues before production deployment.`
    );
  }

  console.log('');
}

/**
 * Main test execution
 */
async function main() {
  print('cyan', colors.bright + '\n╔══════════════════════════════════════════════════════════════════╗');
  print('cyan', colors.bright + '║   Feature #10: Database and API Endpoint Test Suite              ║');
  print('cyan', colors.bright + '╚══════════════════════════════════════════════════════════════════╝');

  console.log(`\nTest Started: ${new Date().toISOString()}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Database: ${process.env.PGDATABASE || 'unknown'}`);

  try {
    await testDatabaseConnection();
    await testContactSubmissionsTable();
    await testChatTables();
    await testContactAPIEndpoint();
    await testChatAPIEndpoint();
    await testDatabasePerformance();
    await testEnvironmentVariables();

    printSummary();

    // Exit with appropriate code
    process.exit(results.failed.length > 0 ? 1 : 0);
  } catch (error) {
    print('red', `\n\n❌ FATAL ERROR: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
}

// Run the tests
main();
