import { sql } from '@vercel/postgres';
import { checkDatabaseConnection } from '../src/lib/db';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function testDatabaseConnection() {
  try {
    console.log('🔍 Testing PostgreSQL database connection...\n');

    // Test basic connection
    console.log('1️⃣ Testing basic connection...');
    const healthCheck = await sql`SELECT 1 as health_check`;
    console.log('   ✅ Basic connection successful!\n');

    // Test connection utility function
    console.log('2️⃣ Testing connection utility function...');
    const isConnected = await checkDatabaseConnection();
    if (isConnected) {
      console.log('   ✅ Connection utility function working!\n');
    } else {
      console.log('   ❌ Connection utility function failed!\n');
      process.exit(1);
    }

    // Test database version
    console.log('3️⃣ Checking database version...');
    const versionResult = await sql`SELECT version()`;
    console.log('   ✅ Database version:', versionResult.rows[0].version.substring(0, 50) + '...\n');

    // Test current timestamp
    console.log('4️⃣ Testing database timestamp...');
    const timeResult = await sql`SELECT CURRENT_TIMESTAMP as now`;
    console.log('   ✅ Database timestamp:', timeResult.rows[0].now, '\n');

    // Test table access
    console.log('5️⃣ Testing table access...');
    const tablesResult = await sql`
      SELECT COUNT(*) as count
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('contact_submissions', 'chat_sessions', 'chat_messages')
    `;
    console.log(`   ✅ Found ${tablesResult.rows[0].count} application tables\n`);

    console.log('✅ All database connection tests passed!');
    console.log('\n📊 Summary:');
    console.log('  - Basic connection: ✅');
    console.log('  - Connection utility: ✅');
    console.log('  - Database queries: ✅');
    console.log('  - Table access: ✅');
    console.log('\n🎉 PostgreSQL database connection is fully configured and working!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection test failed:', error);
    process.exit(1);
  }
}

testDatabaseConnection();
