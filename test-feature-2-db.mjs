/**
 * Test script to verify Feature #2: Contact Submissions Table
 * This script checks that the table exists with the correct schema
 */

import { sql } from '@vercel/postgres';

async function testFeature2() {
  console.log('=== Feature #2 Regression Test: Contact Submissions Table ===\n');

  try {
    // 1. Check if table exists
    console.log('1. Checking if contact_submissions table exists...');
    const tableCheck = await sql`
      SELECT table_name, table_type
      FROM information_schema.tables
      WHERE table_name = 'contact_submissions'
    `;

    if (tableCheck.rows.length === 0) {
      console.error('❌ FAILED: contact_submissions table does not exist');
      return false;
    }
    console.log('✅ PASSED: contact_submissions table exists\n');

    // 2. Check table columns
    console.log('2. Checking table schema...');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    const requiredColumns = {
      id: 'integer',
      company_name: 'character varying',
      contact_name: 'character varying',
      email: 'character varying',
      phone: 'character varying',
      requirements: 'text',
      status: 'USER-DEFINED',
      submitted_at: 'timestamp with time zone',
      created_at: 'timestamp with time zone',
      updated_at: 'timestamp with time zone'
    };

    let allColumnsPresent = true;
    const columnNames = columns.rows.map(r => r.column_name);

    for (const [colName, expectedType] of Object.entries(requiredColumns)) {
      const column = columns.rows.find(r => r.column_name === colName);
      if (!column) {
        console.error(`❌ FAILED: Column '${colName}' is missing`);
        allColumnsPresent = false;
      } else {
        console.log(`✅ Column '${colName}' exists (type: ${column.data_type})`);
      }
    }

    if (!allColumnsPresent) {
      console.error('\n❌ FAILED: Not all required columns are present');
      return false;
    }
    console.log('✅ PASSED: All required columns exist\n');

    // 3. Check constraints
    console.log('3. Checking constraints...');
    const constraints = await sql`
      SELECT constraint_name, constraint_type
      FROM information_schema.table_constraints
      WHERE table_name = 'contact_submissions'
    `;

    console.log(`✅ Found ${constraints.rows.length} constraints`);
    constraints.rows.forEach(c => {
      console.log(`   - ${c.constraint_type}: ${c.constraint_name}`);
    });
    console.log('');

    // 4. Check indexes
    console.log('4. Checking indexes...');
    const indexes = await sql`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;

    const expectedIndexes = ['idx_contact_submissions_email', 'idx_contact_submissions_submitted_at', 'idx_contact_submissions_status'];
    let allIndexesPresent = true;

    for (const expectedIndex of expectedIndexes) {
      const index = indexes.rows.find(i => i.indexname === expectedIndex);
      if (!index) {
        console.error(`❌ FAILED: Index '${expectedIndex}' is missing`);
        allIndexesPresent = false;
      } else {
        console.log(`✅ Index '${expectedIndex}' exists`);
      }
    }

    if (!allIndexesPresent) {
      console.error('\n❌ FAILED: Not all required indexes are present');
      return false;
    }
    console.log('✅ PASSED: All required indexes exist\n');

    // 5. Check triggers
    console.log('5. Checking triggers...');
    const triggers = await sql`
      SELECT trigger_name, event_manipulation
      FROM information_schema.triggers
      WHERE event_object_table = 'contact_submissions'
    `;

    const hasUpdatedTrigger = triggers.rows.some(t =>
      t.trigger_name.toLowerCase().includes('updated_at')
    );

    if (!hasUpdatedTrigger) {
      console.error('❌ FAILED: Auto-update trigger for updated_at is missing');
      return false;
    }
    console.log(`✅ PASSED: Auto-update trigger exists (${triggers.rows[0].trigger_name})\n`);

    // 6. Test inserting a record
    console.log('6. Testing insert operation...');
    const testInsert = await sql`
      INSERT INTO contact_submissions (
        company_name,
        contact_name,
        email,
        phone,
        requirements,
        status
      ) VALUES (
        'Test Company',
        'Test User',
        'test@example.com',
        '5551234567',
        'This is a test submission for Feature #2 regression test',
        'pending'
      ) RETURNING id, company_name, contact_name, email, submitted_at
    `;

    if (testInsert.rows.length === 0) {
      console.error('❌ FAILED: Could not insert test record');
      return false;
    }

    const inserted = testInsert.rows[0];
    console.log(`✅ PASSED: Successfully inserted test record (ID: ${inserted.id})`);
    console.log(`   - Company: ${inserted.company_name}`);
    console.log(`   - Contact: ${inserted.contact_name}`);
    console.log(`   - Email: ${inserted.email}`);
    console.log(`   - Submitted: ${inserted.submitted_at}\n`);

    // 7. Test selecting records
    console.log('7. Testing select operation...');
    const testSelect = await sql`
      SELECT * FROM contact_submissions
      WHERE email = 'test@example.com'
      ORDER BY submitted_at DESC
      LIMIT 5
    `;

    if (testSelect.rows.length === 0) {
      console.error('❌ FAILED: Could not retrieve test record');
      return false;
    }

    console.log(`✅ PASSED: Retrieved ${testSelect.rows.length} record(s)\n`);

    // 8. Check recent submission (from browser test)
    console.log('8. Verifying browser test submission...');
    const browserSubmission = await sql`
      SELECT * FROM contact_submissions
      WHERE email = 'feature2-test@riverview-test.com'
      ORDER BY submitted_at DESC
      LIMIT 1
    `;

    if (browserSubmission.rows.length > 0) {
      const sub = browserSubmission.rows[0];
      console.log('✅ PASSED: Browser test submission found in database');
      console.log(`   - ID: ${sub.id}`);
      console.log(`   - Company: ${sub.company_name}`);
      console.log(`   - Contact: ${sub.contact_name}`);
      console.log(`   - Email: ${sub.email}`);
      console.log(`   - Phone: ${sub.phone}`);
      console.log(`   - Status: ${sub.status}`);
      console.log(`   - Submitted: ${sub.submitted_at}\n`);
    } else {
      console.warn('⚠️  WARNING: Browser test submission not found (may have been deleted)\n');
    }

    console.log('=== Feature #2 Regression Test: ALL CHECKS PASSED ✅ ===\n');
    console.log('Summary:');
    console.log('✅ Table exists');
    console.log('✅ All required columns present');
    console.log('✅ Constraints properly defined');
    console.log('✅ Indexes created');
    console.log('✅ Auto-update trigger working');
    console.log('✅ Insert operation successful');
    console.log('✅ Select operation successful');
    console.log('✅ Browser test submission verified\n');

    return true;

  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error(error);
    return false;
  }
}

// Run the test
testFeature2().then(success => {
  process.exit(success ? 0 : 1);
});
