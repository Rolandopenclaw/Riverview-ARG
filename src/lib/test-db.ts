import { sql } from '@vercel/postgres';

async function testTables() {
  try {
    console.log('Testing database tables...\n');

    // Test 1: Check contact_submissions table
    const contactCount = await sql`SELECT COUNT(*) as count FROM contact_submissions`;
    console.log('✓ contact_submissions table exists');
    console.log(`  Records: ${contactCount.rows[0].count}`);

    // Test 2: Check chat_sessions table
    const sessionsCount = await sql`SELECT COUNT(*) as count FROM chat_sessions`;
    console.log('✓ chat_sessions table exists');
    console.log(`  Records: ${sessionsCount.rows[0].count}`);

    // Test 3: Check chat_messages table
    const messagesCount = await sql`SELECT COUNT(*) as count FROM chat_messages`;
    console.log('✓ chat_messages table exists');
    console.log(`  Records: ${messagesCount.rows[0].count}`);

    console.log('\n✅ All database tables verified successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database test failed:', error);
    process.exit(1);
  }
}

testTables();
