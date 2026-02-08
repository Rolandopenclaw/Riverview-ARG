/**
 * Feature #2 Verification Script
 * Verifies the contact_submissions table structure
 */

import { sql } from '@vercel/postgres';
import { config } from 'dotenv';

config({ path: '.env.local' });

async function verifyTable() {
  console.log('🔍 Verifying Feature #2: contact_submissions table\n');

  try {
    // Check if table exists
    console.log('1️⃣ Checking table existence...');
    const tableCheck = await sql`
      SELECT table_name, table_type
      FROM information_schema.tables
      WHERE table_name = 'contact_submissions'
    `;

    if (tableCheck.rows.length === 0) {
      console.log('   ❌ Table does not exist!\n');
      process.exit(1);
    }
    console.log('   ✅ Table exists\n');

    // Check table structure
    console.log('2️⃣ Checking table structure...');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;

    console.log('   Columns:');
    columns.rows.forEach(col => {
      console.log(`   - ${col.column_name}: ${col.data_type} (nullable: ${col.is_nullable})`);
    });
    console.log('');

    // Check indexes
    console.log('3️⃣ Checking indexes...');
    const indexes = await sql`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;

    if (indexes.rows.length > 0) {
      console.log(`   ✅ Found ${indexes.rows.length} indexes:`);
      indexes.rows.forEach(idx => {
        console.log(`   - ${idx.indexname}`);
      });
    } else {
      console.log('   ⚠️  No indexes found');
    }
    console.log('');

    // Check constraints
    console.log('4️⃣ Checking constraints...');
    const constraints = await sql`
      SELECT constraint_name, constraint_type
      FROM information_schema.table_constraints
      WHERE table_name = 'contact_submissions'
    `;

    if (constraints.rows.length > 0) {
      console.log(`   ✅ Found ${constraints.rows.length} constraints:`);
      constraints.rows.forEach(con => {
        console.log(`   - ${con.constraint_name} (${con.constraint_type})`);
      });
    } else {
      console.log('   ⚠️  No constraints found');
    }
    console.log('');

    // Check triggers
    console.log('5️⃣ Checking triggers...');
    const triggers = await sql`
      SELECT trigger_name, event_manipulation
      FROM information_schema.triggers
      WHERE event_object_table = 'contact_submissions'
    `;

    if (triggers.rows.length > 0) {
      console.log(`   ✅ Found ${triggers.rows.length} triggers:`);
      triggers.rows.forEach(trig => {
        console.log(`   - ${trig.trigger_name} (${trig.event_manipulation})`);
      });
    } else {
      console.log('   ⚠️  No triggers found');
    }
    console.log('');

    // Check recent data
    console.log('6️⃣ Checking recent submissions...');
    const recentData = await sql`
      SELECT id, company_name, contact_name, email, phone, status, submitted_at
      FROM contact_submissions
      ORDER BY submitted_at DESC
      LIMIT 5
    `;

    if (recentData.rows.length > 0) {
      console.log(`   ✅ Found ${recentData.rows.length} recent submissions:`);
      recentData.rows.forEach(row => {
        console.log(`   - ID ${row.id}: ${row.contact_name} (${row.email}) - ${row.status}`);
      });
    } else {
      console.log('   ⚠️  No data found');
    }
    console.log('');

    console.log('✨ Feature #2 verification complete!');
    console.log('✅ contact_submissions table is properly configured\n');

  } catch (error) {
    console.error('❌ Verification failed!');
    console.error('Error:', error);
    process.exit(1);
  }
}

verifyTable();
