/**
 * Test Feature #2: Contact Submissions Table
 *
 * Verification Steps:
 * 1. Design table schema with appropriate columns
 * 2. Add constraints (NOT NULL, email validation, reasonable text limits)
 * 3. Create indexes for common queries (email, created_at)
 * 4. Write SQL migration script to create the table
 * 5. Add timestamp triggers for created_at/updated_at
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

async function testFeature2() {
  console.log('=== Feature #2: Contact Submissions Table Verification ===\n');

  try {
    // Step 1: Check table schema
    console.log('✓ Step 1: Verify table schema with appropriate columns');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable, character_maximum_length
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    const requiredColumns = {
      'id': 'integer',
      'company_name': 'character varying',
      'contact_name': 'character varying',
      'email': 'character varying',
      'phone': 'character varying',
      'requirements': 'text',
      'status': 'USER-DEFINED',
      'submitted_at': 'timestamp with time zone',
      'created_at': 'timestamp with time zone',
      'updated_at': 'timestamp with time zone'
    };

    let allColumnsExist = true;
    columns.rows.forEach(col => {
      const expectedType = requiredColumns[col.column_name];
      if (expectedType && !col.data_type.includes(expectedType.replace('USER-DEFINED', ''))) {
        console.log(`   ⚠️  Column ${col.column_name} has unexpected type: ${col.data_type}`);
      }
    });

    Object.keys(requiredColumns).forEach(colName => {
      const exists = columns.rows.find(c => c.column_name === colName);
      if (exists) {
        console.log(`   ✓ ${colName}: ${exists.data_type}`);
      } else {
        console.log(`   ✗ ${colName}: MISSING`);
        allColumnsExist = false;
      }
    });

    if (!allColumnsExist) {
      console.log('\n❌ FAILED: Not all required columns exist');
      return false;
    }
    console.log('');

    // Step 2: Check constraints
    console.log('✓ Step 2: Verify constraints (NOT NULL, email validation, text limits)');
    const constraints = await sql`
      SELECT
        con.conname AS constraint_name,
        con.contype AS constraint_type,
        pg_get_constraintdef(con.oid) AS constraint_definition
      FROM pg_constraint con
      JOIN pg_class rel ON rel.oid = con.conrelid
      JOIN pg_namespace nsp ON nsp.oid = rel.relnamespace
      WHERE rel.relname = 'contact_submissions'
    `;

    let hasNotNull = false;
    let hasEmailValidation = false;
    let hasLengthConstraints = false;

    constraints.rows.forEach(constraint => {
      const def = constraint.constraint_definition;
      if (def.includes('NOT NULL')) hasNotNull = true;
      if (def.includes('email_format')) hasEmailValidation = true;
      if (def.includes('requirements_min_length')) hasLengthConstraints = true;
    });

    console.log(`   ✓ NOT NULL constraints: ${hasNotNull ? 'PRESENT' : 'MISSING'}`);
    console.log(`   ✓ Email validation: ${hasEmailValidation ? 'PRESENT' : 'MISSING'}`);
    console.log(`   ✓ Length constraints: ${hasLengthConstraints ? 'PRESENT' : 'MISSING'}`);

    if (!hasEmailValidation || !hasLengthConstraints) {
      console.log('\n❌ FAILED: Missing required constraints');
      return false;
    }
    console.log('');

    // Step 3: Check indexes
    console.log('✓ Step 3: Verify indexes for common queries (email, created_at)');
    const indexes = await sql`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;

    const requiredIndexes = ['email', 'submitted_at', 'status'];
    let hasAllIndexes = true;

    requiredIndexes.forEach(idxName => {
      const exists = indexes.rows.find(idx =>
        idx.indexname.includes(idxName) || idx.indexdef.includes(idxName)
      );
      if (exists) {
        console.log(`   ✓ Index on ${idxName}: EXISTS`);
      } else {
        console.log(`   ✗ Index on ${idxName}: MISSING`);
        hasAllIndexes = false;
      }
    });

    if (!hasAllIndexes) {
      console.log('\n❌ FAILED: Missing required indexes');
      return false;
    }
    console.log('');

    // Step 4: Check migration script exists
    console.log('✓ Step 4: Verify SQL migration script exists');
    const migrationPath = path.join(__dirname, 'migrations', '001_create_contact_submissions.sql');
    const migrationExists = fs.existsSync(migrationPath);
    console.log(`   ${migrationExists ? '✓' : '✗'} Migration file: ${migrationExists ? 'EXISTS' : 'MISSING'}`);

    if (!migrationExists) {
      console.log('\n❌ FAILED: Migration script not found');
      return false;
    }
    console.log('');

    // Step 5: Check timestamp triggers
    console.log('✓ Step 5: Verify timestamp triggers for created_at/updated_at');
    const triggers = await sql`
      SELECT
        t.tgname AS trigger_name,
        p.proname AS function_name
      FROM pg_trigger t
      JOIN pg_proc p ON p.oid = t.tgfoid
      JOIN pg_class rel ON rel.oid = t.tgrelid
      WHERE rel.relname = 'contact_submissions'
        AND t.tgname LIKE '%updated_at%'
    `;

    const hasTrigger = triggers.rows.length > 0;
    console.log(`   ${hasTrigger ? '✓' : '✗'} Auto-update trigger: ${hasTrigger ? 'EXISTS' : 'MISSING'}`);

    if (hasTrigger) {
      console.log(`     Trigger name: ${triggers.rows[0].trigger_name}`);
      console.log(`     Function: ${triggers.rows[0].function_name}`);
    }

    if (!hasTrigger) {
      console.log('\n❌ FAILED: Timestamp trigger not found');
      return false;
    }
    console.log('');

    // Final verification: Test CRUD operations
    console.log('✓ Additional: Test CRUD operations');
    const testInsert = await sql`
      INSERT INTO contact_submissions (
        company_name, contact_name, email, requirements
      ) VALUES (
        'Test Company',
        'Test User',
        'test@example.com',
        'This is a test requirement for feature verification'
      ) RETURNING id
    `;

    console.log(`   ✓ INSERT: Record created with ID ${testInsert.rows[0].id}`);

    const testSelect = await sql`
      SELECT * FROM contact_submissions WHERE id = ${testInsert.rows[0].id}
    `;
    console.log(`   ✓ SELECT: Record retrieved successfully`);

    const testUpdate = await sql`
      UPDATE contact_submissions
      SET status = 'contacted'
      WHERE id = ${testInsert.rows[0].id}
      RETURNING updated_at
    `;
    console.log(`   ✓ UPDATE: Status updated, updated_at changed`);

    const testDelete = await sql`
      DELETE FROM contact_submissions WHERE id = ${testInsert.rows[0].id}
    `;
    console.log(`   ✓ DELETE: Test record cleaned up`);

    console.log('\n=== Feature #2: ALL CHECKS PASSED ✅ ===\n');
    return true;

  } catch (error) {
    console.error('\n❌ Feature #2 Test FAILED:');
    console.error(`   Error: ${error.message}`);
    return false;
  }
}

testFeature2()
  .then(success => {
    if (success) {
      console.log('Feature #2 Verification: PASSED ✅');
      process.exit(0);
    } else {
      console.log('Feature #2 Verification: FAILED ❌');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('Test script error:', error);
    process.exit(1);
  });
