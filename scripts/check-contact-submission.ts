import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkRecentSubmission() {
  try {
    console.log('🔍 Checking recent contact submissions...\n');

    const result = await sql`
      SELECT id, email, phone, created_at
      FROM contact_submissions
      ORDER BY created_at DESC
      LIMIT 5
    `;

    console.log('Found', result.rows.length, 'recent submissions:');
    result.rows.forEach(row => {
      console.log('  📝', `ID: ${row.id}, Email: ${row.email}, Phone: ${row.phone}, Created: ${row.created_at}`);
    });

    if (result.rows.length > 0) {
      console.log('\n✅ Contact submissions table is working!');
      process.exit(0);
    } else {
      console.log('\n⚠️  No submissions found in database');
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

checkRecentSubmission();
