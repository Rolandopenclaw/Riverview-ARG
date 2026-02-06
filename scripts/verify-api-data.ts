/**
 * Verify Contact API Data in Database
 *
 * This script queries the database to verify that submissions
 * from the API test were actually saved.
 */

import { config } from 'dotenv';
import { sql } from '@vercel/postgres';

// Load environment variables
config({ path: '.env.local' });

async function verifyData() {
  console.log('========================================');
  console.log('Database Verification - Contact API');
  console.log('========================================\n');

  try {
    // Get recent submissions from the last 5 minutes
    const result = await sql`
      SELECT
        id,
        company_name,
        contact_name,
        email,
        phone,
        status,
        submitted_at
      FROM contact_submissions
      WHERE submitted_at > NOW() - INTERVAL '5 minutes'
      ORDER BY submitted_at DESC
      LIMIT 10
    `;

    console.log(`Found ${result.rows.length} recent submissions:\n`);

    if (result.rows.length === 0) {
      console.log('❌ No recent submissions found');
      console.log('This might indicate the database connection is not working.\n');
      return;
    }

    // Display each submission
    result.rows.forEach((row, index) => {
      console.log(`Submission #${index + 1}:`);
      console.log(`  ID: ${row.id}`);
      console.log(`  Company: ${row.company_name}`);
      console.log(`  Contact: ${row.contact_name}`);
      console.log(`  Email: ${row.email}`);
      console.log(`  Phone: ${row.phone || 'N/A'}`);
      console.log(`  Status: ${row.status}`);
      console.log(`  Submitted: ${row.submitted_at}`);
      console.log('');
    });

    console.log('✅ Database verification complete!');
    console.log(`✅ ${result.rows.length} test submissions found and persisted\n`);

    // Cleanup test data (optional - comment out to keep test data)
    console.log('Cleaning up test data...');
    const deleteResult = await sql`
      DELETE FROM contact_submissions
      WHERE company_name LIKE 'Test Company TEST_%'
      AND submitted_at > NOW() - INTERVAL '5 minutes'
    `;
    console.log(`✅ Cleaned up ${deleteResult.rowCount || 0} test submissions\n`);

  } catch (error) {
    console.error('❌ Database verification failed:', error);
    process.exit(1);
  }

  console.log('========================================\n');
}

verifyData().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
