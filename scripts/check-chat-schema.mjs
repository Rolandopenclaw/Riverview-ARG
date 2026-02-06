import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function checkSchema() {
  const result = await sql`
    SELECT
      column_name,
      data_type,
      is_nullable
    FROM information_schema.columns
    WHERE table_name = 'chat_messages'
    ORDER BY ordinal_position
  `;

  console.log('chat_messages schema:');
  result.rows.forEach(row => {
    console.log(`  ${row.column_name}: ${row.data_type} (nullable: ${row.is_nullable})`);
  });

  const constraints = await sql`
    SELECT
      conname as constraint_name,
      pg_get_constraintdef(c.oid) as constraint_definition
    FROM pg_constraint c
    JOIN pg_namespace n ON n.oid = c.connamespace
    JOIN pg_class cl ON cl.oid = c.conrelid
    WHERE cl.relname = 'chat_messages'
    AND c.contype = 'f'
  `;

  console.log('\nForeign key constraints:');
  constraints.rows.forEach(row => {
    console.log(`  ${row.constraint_name}: ${row.constraint_definition}`);
  });
}

checkSchema().then(() => process.exit(0)).catch(err => { console.error(err); process.exit(1); });
