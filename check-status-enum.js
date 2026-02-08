require('dotenv').config({ path: '.env.local' });
const { sql } = require('@vercel/postgres');

(async () => {
  try {
    const enums = await sql`
      SELECT enumlabel
      FROM pg_enum
      WHERE enumtypid = 'submission_status'::regtype
      ORDER BY enumsortorder
    `;
    console.log('Valid status enum values:');
    enums.rows.forEach(row => console.log('  -', row.enumlabel));
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
