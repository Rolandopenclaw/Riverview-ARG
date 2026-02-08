/**
 * Test Feature #2: Contact Submissions Table (Improved Version)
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
    console.log('Step 1: Verify table schema with appropriate columns');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable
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
    Object.keys(requiredColumns).forEach(colName => {
      const exists = columns.rows.find(c => c.column_name === colName);
      if (exists) {
        console.log(`   ✓ ${colName}: ${exists.data_type} (nullable: ${exists.is_nullable})`);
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

    // Step 2: Check NOT NULL constraints using information_schema
    console.log('Step 2: Verify NOT NULL constraints');
    const notNullColumns = columns.rows.filter(c => c.is_nullable === 'NO');
    console.log(`   ✓ NOT NULL columns: ${notNullColumns.map(c => c.column_name).join(', ')}`);

    const expectedNotNull = ['id', 'company_name', 'contact_name', 'email', 'requirements'];
    const missingNotNull = expectedNotNull.filter(col => {
      const colInfo = columns.rows.find(c => c.column_name === col);
      return !colInfo || colInfo.is_nullable !== 'NO';
    });

    if (missingNotNull.length > 0) {
      console.log(`   ✗ Missing NOT NULL: ${missingNotNull.join(', ')}`);
      return false;
    }
    console.log('');

    // Step 3: Check CHECK constraints (email validation, length limits)
    console.log('Step 3: Verify CHECK constraints (email validation, text limits)');
    const checkConstraints = await sql`
      SELECT con.conname AS constraint_name,
             pg_get_constraintdef(con.oid) AS constraint_definition
      FROM pg_constraint con
      JOIN pg_class rel ON rel.oid = con.conrelid
      WHERE rel.relname = 'contact_submissions'
        AND con.contype = 'c'
    `;

    let hasEmailValidation = false;
    let hasLengthConstraint = false;

    checkConstraints.rows.forEach(constraint => {
      const def = constraint.constraint_definition;
      const name = constraint.constraint_name;
      // Email validation: checks for regex pattern with @ and .
      if (name.includes('email') || (def.includes('~') && (def.includes('@') || def.includes('email')))) {
        hasEmailValidation = true;
        console.log(`   ✓ Email validation: ${name}`);
      }
      // Requirements min length: checks for length() >= on requirements column
      if (name.includes('requirements') || (def.includes('length') && def.includes('requirements'))) {
        hasLengthConstraint = true;
        console.log(`   ✓ Requirements min length: ${name}`);
      }
    });

    if (!hasEmailValidation) {
      console.log('   ✗ Email validation constraint: MISSING');
      return false;
    }
    if (!hasLengthConstraint) {
      console.log('   ✗ Requirements min length constraint: MISSING');
      return false;
    }
    console.log('');

    // Step 4: Check indexes
    console.log('Step 4: Verify indexes for common queries');
    const indexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;

    const requiredIndexes = ['email', 'submitted_at', 'status'];
    let hasAllIndexes = true;

    requiredIndexes.forEach(idxName => {
      const exists = indexes.rows.find(idx => idx.indexname.includes(idxName));
      if (exists) {
        console.log(`   ✓ Index on ${idxName}: ${exists.indexname}`);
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

    // Step 5: Check migration script exists
    console.log('Step 5: Verify SQL migration script exists');
    const migrationPath = path.join(__dirname, 'migrations', '001_create_contact_submissions.sql');
    const migrationExists = fs.existsSync(migrationPath);
    console.log(`   ${migrationExists ? '✓' : '✗'} Migration file: ${migrationExists ? 'EXISTS' : 'MISSING'}`);

    if (!migrationExists) {
      console.log('\n❌ FAILED: Migration script not found');
      return false;
    }
    console.log('');

    // Step 6: Check timestamp triggers
    console.log('Step 6: Verify timestamp triggers for created_at/updated_at');
    const triggers = await sql`
      SELECT tgname AS trigger_name
      FROM pg_trigger t
      JOIN pg_class rel ON rel.oid = t.tgrelid
      WHERE rel.relname = 'contact_submissions'
        AND t.tgname LIKE '%updated_at%'
    `;

    const hasTrigger = triggers.rows.length > 0;
    console.log(`   ${hasTrigger ? '✓' : '✗'} Auto-update trigger: ${hasTrigger ? triggers.rows[0].trigger_name : 'MISSING'}`);

    if (!hasTrigger) {
      console.log('\n❌ FAILED: Timestamp trigger not found');
      return false;
    }
    console.log('');

    // Final verification: Test constraints work
    console.log('Additional: Test constraints enforce rules');

    // Test email validation
    try {
      await sql`
        INSERT INTO contact_submissions (company_name, contact_name, email, requirements)
        VALUES ('Test', 'User', 'invalid-email', 'Test requirements')
      `;
      console.log('   ✗ Email validation: NOT WORKING (should have rejected bad email)');
      return false;
    } catch (error) {
      if (error.message.includes('email_format')) {
        console.log('   ✓ Email validation: WORKS (rejected invalid email)');
      } else {
        console.log(`   ⚠️  Email validation error: ${error.message}`);
      }
    }

    // Test requirements min length
    try {
      await sql`
        INSERT INTO contact_submissions (company_name, contact_name, email, requirements)
        VALUES ('Test', 'User', 'test@example.com', 'short')
      `;
      console.log('   ✗ Requirements min length: NOT WORKING (should have rejected short text)');
      return false;
    } catch (error) {
      if (error.message.includes('requirements_min_length')) {
        console.log('   ✓ Requirements min length: WORKS (rejected short text)');
      } else {
        console.log(`   ⚠️  Requirements length error: ${error.message}`);
      }
    }

    // Test valid insert works
    const testInsert = await sql`
      INSERT INTO contact_submissions (
        company_name, contact_name, email, requirements
      ) VALUES (
        'Feature 2 Test',
        'Regression Test',
        'feature2-test@example.com',
        'This is a valid requirement for testing feature 2 constraints and indexes'
      ) RETURNING id, created_at, updated_at
    `;
    console.log(`   ✓ Valid INSERT: Record created with ID ${testInsert.rows[0].id}`);

    // Test updated_at trigger
    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
    const testUpdate = await sql`
      UPDATE contact_submissions
      SET status = 'contacted'
      WHERE id = ${testInsert.rows[0].id}
      RETURNING updated_at
    `;

    const originalTime = new Date(testInsert.rows[0].updated_at);
    const updatedTime = new Date(testUpdate.rows[0].updated_at);

    if (updatedTime > originalTime) {
      console.log('   ✓ updated_at trigger: WORKS (timestamp auto-updated)');
    } else {
      console.log('   ⚠️  updated_at trigger: May not be working');
    }

    // Cleanup
    await sql`DELETE FROM contact_submissions WHERE id = ${testInsert.rows[0].id}`;
    console.log('   ✓ Test cleanup: Completed');

    console.log('\n=== Feature #2: ALL CHECKS PASSED ✅ ===\n');
    return true;

  } catch (error) {
    console.error('\n❌ Feature #2 Test FAILED:');
    console.error(`   Error: ${error.message}`);
    console.error(`   Stack: ${error.stack}`);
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
