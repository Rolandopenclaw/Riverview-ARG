/**
 * Final Test for Feature #2: Contact Submissions Table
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

async function testFeature2Final() {
  console.log('=== Feature #2: Contact Submissions Table - FINAL VERIFICATION ===\n');

  try {
    // Step 1: Verify table schema
    console.log('Step 1: Verify table schema with appropriate columns');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    const requiredColumns = ['id', 'company_name', 'contact_name', 'email', 'phone', 'requirements', 'status', 'submitted_at', 'created_at', 'updated_at'];
    const missingColumns = requiredColumns.filter(col => !columns.rows.find(c => c.column_name === col));

    if (missingColumns.length > 0) {
      console.log(`   ✗ Missing columns: ${missingColumns.join(', ')}`);
      return false;
    }
    console.log(`   ✓ All ${columns.rows.length} required columns present\n`);

    // Step 2: Verify NOT NULL constraints
    console.log('Step 2: Verify NOT NULL constraints');
    const notNullCols = columns.rows.filter(c => c.is_nullable === 'NO').map(c => c.column_name);
    const expectedNotNull = ['id', 'company_name', 'contact_name', 'email', 'requirements'];
    const missingNotNull = expectedNotNull.filter(col => !notNullCols.includes(col));

    if (missingNotNull.length > 0) {
      console.log(`   ✗ Missing NOT NULL: ${missingNotNull.join(', ')}`);
      return false;
    }
    console.log(`   ✓ NOT NULL constraints: ${notNullCols.join(', ')}\n`);

    // Step 3: Verify CHECK constraints
    console.log('Step 3: Verify CHECK constraints (email validation, text limits)');
    const checkConstraints = await sql`
      SELECT conname, pg_get_constraintdef(oid) as definition
      FROM pg_constraint
      WHERE conrelid = 'contact_submissions'::regclass
        AND contype = 'c'
    `;

    const hasEmailCheck = checkConstraints.rows.some(c => c.conname === 'email_format');
    const hasLengthCheck = checkConstraints.rows.some(c => c.conname === 'requirements_min_length');

    if (!hasEmailCheck) {
      console.log('   ✗ Email validation constraint: MISSING');
      return false;
    }
    if (!hasLengthCheck) {
      console.log('   ✗ Requirements min length constraint: MISSING');
      return false;
    }
    console.log('   ✓ Email validation constraint: PRESENT');
    console.log('   ✓ Requirements min length constraint: PRESENT\n');

    // Step 4: Verify indexes
    console.log('Step 4: Verify indexes for common queries (email, created_at)');
    const indexes = await sql`
      SELECT indexname FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;

    const requiredIndexes = ['email', 'submitted_at', 'status'];
    const missingIndexes = requiredIndexes.filter(idx =>
      !indexes.rows.some(i => i.indexname.includes(idx))
    );

    if (missingIndexes.length > 0) {
      console.log(`   ✗ Missing indexes: ${missingIndexes.join(', ')}`);
      return false;
    }
    console.log(`   ✓ Indexes: ${indexes.rows.length} total (including email, submitted_at, status)\n`);

    // Step 5: Verify migration script
    console.log('Step 5: Verify SQL migration script exists');
    const migrationPath = path.join(__dirname, 'migrations', '001_create_contact_submissions.sql');
    if (!fs.existsSync(migrationPath)) {
      console.log('   ✗ Migration script: MISSING');
      return false;
    }
    console.log('   ✓ Migration script: EXISTS\n');

    // Step 6: Verify timestamp triggers
    console.log('Step 6: Verify timestamp triggers for created_at/updated_at');
    const triggers = await sql`
      SELECT tgname FROM pg_trigger
      WHERE tgrelid = 'contact_submissions'::regclass
        AND tgname LIKE '%updated_at%'
    `;

    if (triggers.rows.length === 0) {
      console.log('   ✗ Auto-update trigger: MISSING');
      return false;
    }
    console.log(`   ✓ Auto-update trigger: ${triggers.rows[0].tgname}\n`);

    // Functional testing
    console.log('Step 7: Functional testing of constraints');

    // Test email validation
    let emailTestPassed = false;
    try {
      await sql`
        INSERT INTO contact_submissions (company_name, contact_name, email, requirements)
        VALUES ('Test', 'User', 'bad-email', 'Test requirements')
      `;
    } catch (error) {
      if (error.message.includes('email_format')) {
        console.log('   ✓ Email validation: REJECTS invalid email');
        emailTestPassed = true;
      }
    }
    if (!emailTestPassed) {
      console.log('   ✗ Email validation: NOT WORKING');
      return false;
    }

    // Test requirements min length
    let lengthTestPassed = false;
    try {
      await sql`
        INSERT INTO contact_submissions (company_name, contact_name, email, requirements)
        VALUES ('Test', 'User', 'test@example.com', 'short')
      `;
    } catch (error) {
      if (error.message.includes('requirements_min_length')) {
        console.log('   ✓ Requirements min length: REJECTS short text');
        lengthTestPassed = true;
      }
    }
    if (!lengthTestPassed) {
      console.log('   ✗ Requirements min length: NOT WORKING');
      return false;
    }

    // Test valid insert
    const insertResult = await sql`
      INSERT INTO contact_submissions (
        company_name, contact_name, email, phone, requirements
      ) VALUES (
        'Feature 2 Test Co',
        'Regression Tester',
        'feature2-test@example.com',
        '555-1234',
        'This is a valid requirement that meets the minimum length constraint for testing.'
      ) RETURNING id, created_at, updated_at
    `;
    console.log(`   ✓ Valid INSERT: Record created (ID: ${insertResult.rows[0].id})`);

    // Test updated_at trigger
    await new Promise(resolve => setTimeout(resolve, 1000));
    const updateResult = await sql`
      UPDATE contact_submissions
      SET status = 'contacted'
      WHERE id = ${insertResult.rows[0].id}
      RETURNING updated_at
    `;

    const originalTime = new Date(insertResult.rows[0].updated_at);
    const updatedTime = new Date(updateResult.rows[0].updated_at);

    if (updatedTime > originalTime) {
      console.log('   ✓ updated_at trigger: Auto-updates on modification');
    } else {
      console.log('   ✗ updated_at trigger: NOT WORKING');
      return false;
    }

    // Cleanup
    await sql`DELETE FROM contact_submissions WHERE id = ${insertResult.rows[0].id}`;
    console.log('   ✓ Cleanup: Test record removed\n');

    console.log('=== Feature #2: ALL CHECKS PASSED ✅ ===\n');
    return true;

  } catch (error) {
    console.error('\n❌ Test FAILED:', error.message);
    return false;
  }
}

testFeature2Final()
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
    console.error('Script error:', error);
    process.exit(1);
  });
