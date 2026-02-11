const { sql } = require('@vercel/postgres');

async function checkContactSubmission() {
  try {
    const result = await sql`
      SELECT * FROM contact_submissions
      WHERE email LIKE 'feature6@test.example.com'
      ORDER BY submitted_at DESC
      LIMIT 1
    `;

    if (result.rows.length > 0) {
      console.log('Contact submission found in database:');
      console.log(JSON.stringify(result.rows[0], null, 2));
      return true;
    } else {
      console.log('Contact submission not found in database');
      return false;
    }
  } catch (error) {
    console.error('Error checking database:', error.message);
    return false;
  }
}

checkContactSubmission().then(found => {
  process.exit(found ? 0 : 1);
});
