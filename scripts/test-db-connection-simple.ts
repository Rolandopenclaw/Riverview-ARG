import { checkDatabaseConnection } from '../src/lib/db';

console.log('Testing database connection...');
checkDatabaseConnection().then(connected => {
  console.log('Database connection:', connected ? '✅ SUCCESS' : '❌ FAILED');
  process.exit(connected ? 0 : 1);
}).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
