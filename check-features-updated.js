const Database = require('better-sqlite3');
const db = new Database('features.db');

console.log('\n' + '='.repeat(80));
console.log('📊 RIVERVIEW ASSETS RECOVERY - FEATURE DATABASE STATUS');
console.log('='.repeat(80) + '\n');

const stats = db.prepare(`
  SELECT
    COUNT(*) as total,
    COUNT(CASE WHEN status = 'passed' THEN 1 END) as passed,
    COUNT(CASE WHEN status != 'passed' THEN 1 END) as pending
  FROM features
`).get();

console.log('📈 OVERALL STATISTICS');
console.log('─'.repeat(80));
console.log(`Total Features:     ${stats.total}`);
console.log(`✅ Passed:           ${stats.passed}`);
console.log(`⏳ Pending:          ${stats.pending}`);
console.log(`Completion:          ${((stats.passed / stats.total) * 100).toFixed(1)}%\n`);

// Category breakdown
const categories = db.prepare(`
  SELECT
    category,
    COUNT(*) as total,
    COUNT(CASE WHEN status = 'passed' THEN 1 END) as passed
  FROM features
  GROUP BY category
  ORDER BY total DESC
`).all();

console.log('📁 BY CATEGORY');
console.log('─'.repeat(80));
categories.forEach(cat => {
  const percent = ((cat.passed / cat.total) * 100).toFixed(1);
  const bar = '█'.repeat(Math.floor(percent / 5)) + '░'.repeat(20 - Math.floor(percent / 5));
  console.log(`${cat.category.padEnd(20)} ${cat.passed.toString().padStart(3)}/${cat.total.toString().padEnd(3)} [${bar}] ${percent}%`);
});
console.log('');

if (stats.pending > 0) {
  console.log('⏳ PENDING FEATURES (Priority Order)');
  console.log('─'.repeat(80));
  const pending = db.prepare(`
    SELECT id, name, category, priority, status
    FROM features
    WHERE status != 'passed'
    ORDER BY priority
    LIMIT 20
  `).all();

  if (pending.length === 0) {
    console.log('No pending features found!\n');
  } else {
    pending.forEach((f, i) => {
      const statusIcon = f.status === 'in_progress' ? '🔄' : '⏳';
      console.log(`${statusIcon} #${f.id.toString().padEnd(4)} [${f.category.padEnd(15)}] ${f.name}`);
    });

    if (pending.length >= 20) {
      const remaining = stats.pending - 20;
      console.log(`\n... and ${remaining} more pending features`);
    }
    console.log('');
  }

  // Show recently completed
  console.log('✅ RECENTLY COMPLETED (Last 10)');
  console.log('─'.repeat(80));
  const recent = db.prepare(`
    SELECT id, name, category
    FROM features
    WHERE status = 'passed'
    ORDER BY id DESC
    LIMIT 10
  `).all();

  recent.forEach((f, i) => {
    console.log(`✅ #${f.id.toString().padEnd(4)} [${f.category.padEnd(15)}] ${f.name}`);
  });
  console.log('');

} else {
  console.log('🎉 ' + '='.repeat(76));
  console.log('✅ ALL FEATURES COMPLETE!');
  console.log('='.repeat(80) + '\n');
}

console.log('─'.repeat(80) + '\n');

db.close();
