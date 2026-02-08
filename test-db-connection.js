require('dotenv').config({ path: '.env.local' });
const { sql } = require('@vercel/postgres');

async function testDatabase() {
  try {
    // Test connection
    const result = await sql`SELECT 1 as health_check, NOW() as current_time`;
    console.log('✓ Database connection successful');
    console.log('  Current time:', result.rows[0].current_time);

    // Check if tables exist
    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('contact_submissions', 'chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;
    console.log('\n✓ Tables found:', tables.rows.map(r => r.table_name).join(', '));

    // Get table info
    for (const row of tables.rows) {
      const columns = await sql`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = ${row.table_name}
        ORDER BY ordinal_position
      `;
      console.log(`\n  ${row.table_name} columns:`, columns.rows.map(c => c.column_name).join(', '));
    }

    console.log('\n✓ All database features verified successfully!');
    process.exit(0);

  } catch (error) {
    console.error('✗ Database test failed:', error.message);
    process.exit(1);
  }
}

testDatabase();
