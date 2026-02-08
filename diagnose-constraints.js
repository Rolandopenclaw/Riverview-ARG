/**
 * Diagnose constraints on contact_submissions table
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

async function diagnoseConstraints() {
  console.log('=== Diagnosing contact_submissions Constraints ===\n');

  try {
    // Check all constraints
    console.log('All CHECK constraints:');
    const checkConstraints = await sql`
      SELECT con.conname AS constraint_name,
             pg_get_constraintdef(con.oid) AS constraint_definition
      FROM pg_constraint con
      JOIN pg_class rel ON rel.oid = con.conrelid
      WHERE rel.relname = 'contact_submissions'
        AND con.contype = 'c'
    `;

    if (checkConstraints.rows.length === 0) {
      console.log('   ❌ NO CHECK CONSTRAINTS FOUND!\n');
      console.log('This means the migration script may not have been run completely.');
    } else {
      checkConstraints.rows.forEach(constraint => {
        console.log(`   - ${constraint.constraint_name}`);
        console.log(`     ${constraint.constraint_definition}\n`);
      });
    }

    // Show what the migration should create
    console.log('\n=== Running Migration to Add Missing Constraints ===\n');

    // Add the missing constraints
    console.log('Adding email_format constraint...');
    await sql`
      ALTER TABLE contact_submissions
      ADD CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
    `;
    console.log('✓ email_format constraint added\n');

    console.log('Adding requirements_min_length constraint...');
    await sql`
      ALTER TABLE contact_submissions
      ADD CONSTRAINT requirements_min_length CHECK (LENGTH(requirements) >= 10)
    `;
    console.log('✓ requirements_min_length constraint added\n');

    console.log('=== Verification ===');
    const verify = await sql`
      SELECT con.conname AS constraint_name
      FROM pg_constraint con
      JOIN pg_class rel ON rel.oid = con.conrelid
      WHERE rel.relname = 'contact_submissions'
        AND con.contype = 'c'
    `;

    console.log(`\nTotal CHECK constraints: ${verify.rows.length}`);
    verify.rows.forEach(con => {
      console.log(`   ✓ ${con.constraint_name}`);
    });

    console.log('\n✅ All constraints successfully added!');

  } catch (error) {
    if (error.message.includes('already exists')) {
      console.log('\n⚠️  Some constraints already exist (this is OK)');
    } else {
      console.error('\n❌ Error:', error.message);
      throw error;
    }
  }
}

diagnoseConstraints()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Script error:', error);
    process.exit(1);
  });
