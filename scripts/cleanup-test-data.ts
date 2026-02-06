/**
 * Clean up test chat data from database
 */

import { config } from 'dotenv';
config({ path: '.env.local' });

import { sql } from '@vercel/postgres';

async function cleanupTestData() {
  console.log('\n🧹 Cleaning up test chat data\n');

  try {
    // Delete test sessions (those starting with 'test-' or 'browser-test-')
    const result = await sql`
      DELETE FROM chat_sessions
      WHERE session_id LIKE 'test-%' OR session_id LIKE 'browser-test-%'
      RETURNING session_id
    `;

    console.log(`✅ Deleted ${result.rows.length} test sessions`);

    // Messages are automatically deleted due to CASCADE
    console.log(`✅ Associated messages also deleted (CASCADE)`);

    // Verify cleanup
    const remaining = await sql`
      SELECT COUNT(*) as count FROM chat_sessions
      WHERE session_id LIKE 'test-%' OR session_id LIKE 'browser-test-%'
    `;

    console.log(`\n📊 Remaining test sessions: ${remaining.rows[0].count}`);

    if (remaining.rows[0].count === 0) {
      console.log('\n✅ Cleanup successful - all test data removed\n');
    } else {
      console.log('\n⚠️  Some test data remains\n');
    }

  } catch (error) {
    console.error('❌ Cleanup error:', error);
  }
}

cleanupTestData();
