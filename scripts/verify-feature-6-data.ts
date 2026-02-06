import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function verifyData() {
  try {
    const result = await sql`
      SELECT * FROM contact_submissions
      WHERE company_name LIKE 'TEST_FEATURE_6%'
      ORDER BY submitted_at DESC
      LIMIT 1
    `;

    if (result.rows.length > 0) {
      console.log('✅ Data found in database:');
      console.log(JSON.stringify(result.rows[0], null, 2));
    } else {
      console.log('❌ No data found in database');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

verifyData();
