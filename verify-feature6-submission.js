/**
 * Verification Script for Feature #6: Split Panel Contact Form
 *
 * This script verifies that the test submission was saved to the database
 */

const { sql } = require('@vercel/postgres');

async function verifySubmission() {
  console.log('=== Feature #6: Split Panel Contact Form Verification ===\n');

  try {
    // Query for the test submission
    const result = await sql`
      SELECT
        id,
        company_name,
        contact_name,
        email,
        phone,
        requirements,
        status,
        submitted_at
      FROM contact_submissions
      WHERE company_name = 'TEST_COMPANY_FEATURE6_FIXED'
      ORDER BY submitted_at DESC
      LIMIT 5
    `;

    if (result.rows.length === 0) {
      console.log('❌ VERIFICATION FAILED');
      console.log('No test submission found in database');
      return false;
    }

    console.log('✅ VERIFICATION PASSED');
    console.log(`Found ${result.rows.length} test submission(s)\n`);

    result.rows.forEach((row, index) => {
      console.log(`--- Submission #${index + 1} ---`);
      console.log(`ID: ${row.id}`);
      console.log(`Company: ${row.company_name}`);
      console.log(`Contact: ${row.contact_name}`);
      console.log(`Email: ${row.email}`);
      console.log(`Phone: ${row.phone}`);
      console.log(`Status: ${row.status}`);
      console.log(`Submitted: ${row.submitted_at}`);
      console.log(`Requirements: ${row.requirements.substring(0, 80)}...`);
      console.log('');
    });

    return true;

  } catch (error) {
    console.error('❌ DATABASE ERROR');
    console.error(error.message);
    return false;
  }
}

verifySubmission().then(success => {
  process.exit(success ? 0 : 1);
});
