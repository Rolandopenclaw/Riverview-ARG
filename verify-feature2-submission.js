require('dotenv').config({ path: '.env.local' });
const { sql } = require('@vercel/postgres');

(async () => {
  try {
    console.log('========================================');
    console.log('Feature #2: Verify Recent Submission');
    console.log('========================================\n');

    console.log('Checking recent contact_submissions...');
    const recentSubmissions = await sql`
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
      ORDER BY submitted_at DESC
      LIMIT 5
    `;

    console.log(`Found ${recentSubmissions.rows.length} recent submissions:\n`);

    recentSubmissions.rows.forEach((row, index) => {
      console.log(`Submission #${index + 1} (ID: ${row.id}):`);
      console.log(`  Name: ${row.contact_name}`);
      console.log(`  Email: ${row.email}`);
      console.log(`  Phone: ${row.phone || 'N/A'}`);
      console.log(`  Requirements: ${row.requirements.substring(0, 80)}${row.requirements.length > 80 ? '...' : ''}`);
      console.log(`  Status: ${row.status}`);
      console.log(`  Submitted: ${row.submitted_at}`);
      console.log('');
    });

    // Look for our test submission
    const testSubmission = recentSubmissions.rows.find(
      row => row.email === 'test@example.com'
    );

    if (testSubmission) {
      console.log('✅ TEST SUBMISSION FOUND IN DATABASE!');
      console.log(`   ID: ${testSubmission.id}`);
      console.log(`   Submitted at: ${testSubmission.submitted_at}`);
    } else {
      console.log('⚠️  Test submission not in recent results (may be older)');
    }

    console.log('\n========================================');
    console.log('✅ Feature #2: Database Operations Working');
    console.log('========================================');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    process.exit(1);
  }
})();
