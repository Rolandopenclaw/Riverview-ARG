/**
 * Check current constraints on contact_submissions table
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

async function checkConstraints() {
  try {
    const result = await sql`
      SELECT con.conname AS constraint_name,
             pg_get_constraintdef(con.oid) AS constraint_definition
      FROM pg_constraint con
      JOIN pg_class rel ON rel.oid = con.conrelid
      WHERE rel.relname = 'contact_submissions'
        AND con.contype = 'c'
    `;

    console.log('Current CHECK constraints on contact_submissions:');
    if (result.rows.length === 0) {
      console.log('  (none)');
    } else {
      result.rows.forEach(con => {
        console.log(`  - ${con.constraint_name}: ${con.constraint_definition}`);
      });
    }
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkConstraints();
