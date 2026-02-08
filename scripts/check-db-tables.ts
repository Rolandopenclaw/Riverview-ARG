import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkTables() {
  try {
    console.log('🔍 Checking database tables...\n');

    const result = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('contact_submissions', 'chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;

    console.log('Found', result.rows.length, 'tables:');
    result.rows.forEach(row => {
      console.log('  ✅', row.table_name);
    });

    if (result.rows.length === 3) {
      console.log('\n✅ All database tables exist!');
      process.exit(0);
    } else {
      console.log('\n⚠️  Expected 3 tables, found', result.rows.length);
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

checkTables();
