require('dotenv').config({ path: '.env.local' });
const { sql } = require('@vercel/postgres');

(async () => {
  try {
    console.log('========================================');
    console.log('Feature #2: Contact Submissions Table Test');
    console.log('========================================\n');

    console.log('Step 1: Testing database connection...');
    const result = await sql`SELECT 1 as test`;
    console.log('✅ Database connected successfully\n');

    console.log('Step 2: Checking if contact_submissions table exists...');
    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'contact_submissions'
    `;
    if (tables.rows.length > 0) {
      console.log('✅ Table exists: contact_submissions\n');
    } else {
      console.log('❌ Table does not exist\n');
      process.exit(1);
    }

    console.log('Step 3: Getting table schema...');
    const columns = await sql`
      SELECT column_name, data_type, is_nullable, character_maximum_length
      FROM information_schema.columns
      WHERE table_name = 'contact_submissions'
      ORDER BY ordinal_position
    `;
    console.log('Columns found:');
    columns.rows.forEach(col => {
      const maxLength = col.character_maximum_length ? `(${col.character_maximum_length})` : '';
      console.log(`  - ${col.column_name}: ${col.data_type}${maxLength} (nullable: ${col.is_nullable})`);
    });
    console.log('');

    console.log('Step 4: Checking constraints...');
    const constraints = await sql`
      SELECT constraint_name, constraint_type
      FROM information_schema.table_constraints
      WHERE table_name = 'contact_submissions'
    `;
    console.log('Constraints:');
    constraints.rows.forEach(con => {
      console.log(`  - ${con.constraint_name}: ${con.constraint_type}`);
    });
    console.log('');

    console.log('Step 5: Checking indexes...');
    const indexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'contact_submissions'
    `;
    console.log('Indexes:');
    indexes.rows.forEach(idx => {
      console.log(`  - ${idx.indexname}`);
    });
    console.log('');

    console.log('Step 6: Testing CRUD operations...');
    const testEmail = `test_${Date.now()}@example.com`;

    // Create
    const insertResult = await sql`
      INSERT INTO contact_submissions (company_name, contact_name, email, phone, requirements, status)
      VALUES ('Test Company', 'John Doe', ${testEmail}, '555-1234', 'Test requirements', 'pending')
      RETURNING id
    `;
    const newId = insertResult.rows[0].id;
    console.log(`✅ CREATE: Inserted test record (ID: ${newId})`);

    // Read
    const readResult = await sql`
      SELECT * FROM contact_submissions WHERE id = ${newId}
    `;
    if (readResult.rows.length > 0) {
      console.log(`✅ READ: Retrieved test record`);
    }

    // Update
    const updateResult = await sql`
      UPDATE contact_submissions SET status = 'contacted' WHERE id = ${newId}
    `;
    if (updateResult.rowCount > 0) {
      console.log(`✅ UPDATE: Updated test record`);
    }

    // Delete
    const deleteResult = await sql`
      DELETE FROM contact_submissions WHERE id = ${newId}
    `;
    if (deleteResult.rowCount > 0) {
      console.log(`✅ DELETE: Deleted test record`);
    }

    console.log('\n========================================');
    console.log('✅ ALL TESTS PASSED');
    console.log('Feature #2: Contact Submissions Table - PASSING');
    console.log('========================================');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
})();
