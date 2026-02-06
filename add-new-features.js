const Database = require('better-sqlite3');
const fs = require('fs');

const db = new Database('features.db');

// Read the new features
const newFeatures = JSON.parse(fs.readFileSync('./new-features-contact-chat.json', 'utf8'));

// Get the max current ID and priority
const maxFeature = db.prepare('SELECT MAX(id) as max_id, MAX(priority) as max_priority FROM features').get();
const nextId = (maxFeature.max_id || 0) + 1;
const nextPriority = (maxFeature.max_priority || 0) + 1;

console.log('\n=== ADDING NEW FEATURES TO DATABASE ===\n');
console.log(`Starting from ID: ${nextId}, Priority: ${nextPriority}`);
console.log(`Total features to add: ${newFeatures.length}\n`);

// Insert each feature
const insert = db.prepare(`
  INSERT INTO features (name, description, category, passes, in_progress, priority, steps, depends_on_indices)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

newFeatures.forEach((feature, index) => {
  const featureId = nextId + index;
  const priority = nextPriority + index;

  const stepsStr = JSON.stringify(feature.steps);

  insert.run(
    feature.name,
    feature.description,
    feature.category,
    0, // passes
    0, // in_progress
    priority,
    stepsStr,
    JSON.stringify([]) // No dependencies for new features
  );

  console.log(`✅ Added #${featureId} [${feature.category}] (Priority ${priority}): ${feature.name}`);
});

// Get updated stats
const stats = db.prepare(`
  SELECT
    COUNT(*) as total,
    COUNT(CASE WHEN passes = 1 THEN 1 END) as passed,
    COUNT(CASE WHEN passes = 0 THEN 1 END) as pending
  FROM features
`).get();

console.log('\n=== DATABASE UPDATED ===\n');
console.log(`Total Features: ${stats.total}`);
console.log(`Passed: ${stats.passed}`);
console.log(`Pending: ${stats.pending}`);
console.log(`Completion: ${((stats.passed / stats.total) * 100).toFixed(1)}%\n`);

console.log('=== NEW FEATURES READY FOR IMPLEMENTATION ===\n');
console.log('The coding agent can now work on these features in priority order!');

db.close();
