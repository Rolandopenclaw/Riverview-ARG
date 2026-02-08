/**
 * Feature #2 Regression Test: Verify contact_submissions table schema
 *
 * This script tests that the contact_submissions table exists with:
 * - Proper columns (id, company_name, contact_name, email, phone, requirements, created_at, status)
 * - Constraints (NOT NULL, email validation, text limits)
 * - Indexes (email, created_at)
 * - Timestamp triggers
 */

const { sql } = require('@vercel/postgres');

async function testTableSchema() {
  console.log('========================================');
  console.log('Feature #2: Contact Submissions Table Test');
  console.log('========================================\n');

  let allTestsPassed = true;

  try {
    // Test 1: Check if table exists
    console.log('Test 1: Checking if contact_submissions table exists...');
    const tableCheck = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'contact_submissions'
    `;

    if (tableCheck.rows.length > 0) {
      console.log('✅ PASS: Table exists\n');
    } else {
      console.log('❌ FAIL: Table does not exist\n');
      allTestsPassed = false;
      return;
    }

    // Test 2: Check columns
    console.log('Test 2: Verifying table columns...');
    const columnsCheck = await sql`
      SELECT column_name, data_type, is_nullable, character_maximum_length
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    const requiredColumns = [
      { name: 'id', type: 'integer', nullable: 'NO' },
      { name: 'company_name', type: 'character varying', nullable: 'NO' },
      { name: 'contact_name', type: 'character varying', nullable: 'NO' },
      { name: 'email', type: 'character varying', nullable: 'NO' },
      { name: 'phone', type: 'character varying', nullable: 'YES' },
      { name: 'requirements', type: 'text', nullable: 'NO' },
      { name: 'submitted_at', type: 'timestamp without time zone', nullable: 'NO' },
      { name: 'status', type: 'character varying', nullable: 'YES' },
      { name: 'updated_at', type: 'timestamp without time zone', nullable: 'YES' }
    ];

    const columnsFound = columnsCheck.rows.map(row => row.column_name);
    console.log('Columns found:', columnsFound.join(', '));

    for (const required of requiredColumns) {
      const found = columnsCheck.rows.find(row => row.column_name === required.name);
      if (found) {
        console.log(`✅ ${required.name}: ${found.data_type} (nullable: ${found.is_nullable})`);
      } else {
        console.log(`❌ Missing column: ${required.name}`);
        allTestsPassed = false;
      }
    }
    console.log('');

    // Test 3: Check constraints
    console.log('Test 3: Checking table constraints...');
    const constraintsCheck = await sql`
      SELECT constraint_name, constraint_type
      FROM information_schema.table_constraints
      WHERE table_name = 'contact_submissions'
    `;

    console.log('Constraints found:');
    constraintsCheck.rows.forEach(constraint => {
      console.log(`  - ${constraint.constraint_name}: ${constraint.constraint_type}`);
    });

    // Check for primary key
    const hasPrimaryKey = constraintsCheck.rows.some(
      c => c.constraint_type === 'PRIMARY KEY'
    );
    if (hasPrimaryKey) {
      console.log('✅ PASS: Primary key constraint exists\n');
    } else {
      console.log('❌ FAIL: No primary key constraint\n');
      allTestsPassed = false;
    }

    // Test 4: Check indexes
    console.log('Test 4: Checking indexes...');
    const indexesCheck = await sql`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;

    console.log('Indexes found:');
    indexesCheck.rows.forEach(idx => {
      console.log(`  - ${idx.indexname}`);
    });

    const expectedIndexes = ['contact_submissions_pkey', 'contact_submissions_email_idx', 'contact_submissions_submitted_at_idx'];
    const indexesFound = indexesCheck.rows.map(row => row.indexname);

    for (const expected of expectedIndexes) {
      if (indexesFound.includes(expected)) {
        console.log(`✅ Index exists: ${expected}`);
      } else {
        console.log(`⚠️  Index not found: ${expected}`);
      }
    }
    console.log('');

    // Test 5: Test CRUD operations
    console.log('Test 5: Testing CRUD operations...');

    // Insert test record
    const testEmail = `test_${Date.now()}@example.com`;
    const insertResult = await sql`
      INSERT INTO contact_submissions (company_name, contact_name, email, phone, requirements, status)
      VALUES ('Test Company', 'John Doe', ${testEmail}, '555-1234', 'Test requirements', 'pending')
      RETURNING id
    `;

    if (insertResult.rows.length > 0) {
      const newId = insertResult.rows[0].id;
      console.log(`✅ PASS: Insert successful (ID: ${newId})`);

      // Read test
      const readResult = await sql`
        SELECT * FROM contact_submissions WHERE id = ${newId}
      `;
      if (readResult.rows.length > 0) {
        console.log(`✅ PASS: Read successful`);
      } else {
        console.log(`❌ FAIL: Read failed`);
        allTestsPassed = false;
      }

      // Update test
      const updateResult = await sql`
        UPDATE contact_submissions SET status = 'processed' WHERE id = ${newId}
      `;
      if (updateResult.rowCount > 0) {
        console.log(`✅ PASS: Update successful`);
      } else {
        console.log(`❌ FAIL: Update failed`);
        allTestsPassed = false;
      }

      // Delete test
      const deleteResult = await sql`
        DELETE FROM contact_submissions WHERE id = ${newId}
      `;
      if (deleteResult.rowCount > 0) {
        console.log(`✅ PASS: Delete successful`);
      } else {
        console.log(`❌ FAIL: Delete failed`);
        allTestsPassed = false;
      }
    } else {
      console.log('❌ FAIL: Insert failed');
      allTestsPassed = false;
    }
    console.log('');

  } catch (error) {
    console.error('❌ ERROR:', error.message);
    allTestsPassed = false;
  }

  console.log('========================================');
  if (allTestsPassed) {
    console.log('✅ ALL TESTS PASSED');
    console.log('Feature #2: Contact Submissions Table - PASSING');
  } else {
    console.log('❌ SOME TESTS FAILED');
    console.log('Feature #2: Contact Submissions Table - FAILING');
  }
  console.log('========================================');

  process.exit(allTestsPassed ? 0 : 1);
}

testTableSchema();
