import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function verify() {
  const result = await sql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
    AND table_name IN ('chat_sessions', 'chat_messages')
    ORDER BY table_name
  `;

  if (result.rows.length === 0) {
    console.log('✅ Verification complete: chat_sessions and chat_messages tables do not exist');
    process.exit(0);
  } else {
    console.log('❌ Verification failed: Found chat tables:', result.rows);
    process.exit(1);
  }
}

verify();
