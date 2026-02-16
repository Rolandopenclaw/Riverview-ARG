const { sql } = require('@vercel/postgres');

async function checkCounties() {
  try {
    const result = await sql`SELECT state_code, COUNT(*) as count FROM counties GROUP BY state_code ORDER BY state_code`;
    console.log('Counties by state:');
    result.rows.forEach(row => {
      console.log(`${row.state_code}: ${row.count}`);
    });
    const total = await sql`SELECT COUNT(*) as total FROM counties`;
    console.log(`\nTotal counties: ${total.rows[0].total}`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkCounties();
