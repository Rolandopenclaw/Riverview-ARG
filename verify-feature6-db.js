const { sql } = require('@vercel/postgres');

async function checkDatabase() {
  try {
    const result = await sql`
      SELECT * FROM contact_submissions
      WHERE email = 'test@feature6.com'
      ORDER BY submitted_at DESC
      LIMIT 1
    `;

    if (result.rows.length > 0) {
      console.log('✅ Database verification successful!');
      console.log('Found submission:');
      console.log('  ID:', result.rows[0].id);
      console.log('  Company:', result.rows[0].company_name);
      console.log('  Contact:', result.rows[0].contact_name);
      console.log('  Email:', result.rows[0].email);
      console.log('  Phone:', result.rows[0].phone);
      console.log('  Requirements:', result.rows[0].requirements.substring(0, 50) + '...');
      console.log('  Status:', result.rows[0].status);
      console.log('  Submitted:', result.rows[0].submitted_at);
      process.exit(0);
    } else {
      console.log('❌ No submission found in database');
      process.exit(1);
    }
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkDatabase();
