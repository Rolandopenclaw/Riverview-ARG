import { sql } from '@vercel/postgres';

async function checkChatTables() {
  try {
    const result = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name LIKE 'chat_%'
      ORDER BY table_name
    `;

    if (result.rows.length === 0) {
      console.log('No chat tables found in database');
    } else {
      console.log('Found chat tables:');
      result.rows.forEach(row => console.log('  -', row.table_name));
    }
  } catch (error) {
    console.error('Error checking tables:', error.message);
  }
}

checkChatTables();
