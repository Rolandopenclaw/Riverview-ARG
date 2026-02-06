import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function cleanupTestData() {
  try {
    const result = await sql`
      DELETE FROM contact_submissions
      WHERE company_name LIKE 'TEST_FEATURE_6%'
      RETURNING id, company_name
    `;

    if (result.rows.length > 0) {
      console.log(`✅ Cleaned up ${result.rows.length} test record(s):`);
      result.rows.forEach(row => {
        console.log(`   - ID: ${row.id}, Company: ${row.company_name}`);
      });
    } else {
      console.log('ℹ️ No test data found to clean up');
    }
  } catch (error) {
    console.error('❌ Error cleaning up test data:', error);
  }
}

cleanupTestData();
