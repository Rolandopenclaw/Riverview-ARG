const Database = require('better-sqlite3');
const db = new Database('features.db');

console.log('\n=== FEATURE DATABASE STATUS ===\n');

const stats = db.prepare(`
  SELECT
    COUNT(*) as total,
    COUNT(CASE WHEN status = 'passed' THEN 1 END) as passed,
    COUNT(CASE WHEN status != 'passed' THEN 1 END) as pending
  FROM features
`).get();

console.log('Total Features:', stats.total);
console.log('Passed:', stats.passed);
console.log('Pending:', stats.pending);
console.log('Completion:', ((stats.passed / stats.total) * 100).toFixed(1) + '%');

if (stats.pending > 0) {
  console.log('\n=== PENDING FEATURES ===\n');
  const pending = db.prepare(`
    SELECT id, name, category, priority, status
    FROM features
    WHERE status != 'passed'
    ORDER BY priority
  `).all();

  pending.forEach(f => {
    console.log(`#${f.id} [${f.category}] (Priority ${f.priority}): ${f.name}`);
    console.log(`  Status: ${f.status}\n`);
  });
} else {
  console.log('\n✅ ALL FEATURES COMPLETE!');
}

db.close();
