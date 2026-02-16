/**
 * Count total counties in the database
 */

const fs = require('fs');
const path = require('path');

// Read the counties data file
const countiesFilePath = path.join(__dirname, '../src/lib/counties-data.ts');
const content = fs.readFileSync(countiesFilePath, 'utf-8');

// Find all county entries by looking for the pattern "name:" inside county objects
// This is more reliable than trying to parse TypeScript
const countyNameRegex = /\s+name:\s*['"]([^'"]+)['"],\s*\n\s+state:\s*['"]([^'"]+)['"],/g;

let match;
const countiesByState = {};
let totalCount = 0;

while ((match = countyNameRegex.exec(content)) !== null) {
  totalCount++;
  const countyName = match[1];
  const state = match[2];

  if (!countiesByState[state]) {
    countiesByState[state] = 0;
  }
  countiesByState[state]++;
}

console.log('\n=== County Count by State ===\n');
Object.keys(countiesByState).sort().forEach(state => {
  console.log(`${state}: ${countiesByState[state]} counties`);
});

console.log(`\nTotal: ${totalCount} counties\n`);

// Also verify coordinate count
const coordRegex = /coordinates:\s*\{\s*lat:\s*(-?\d+\.?\d*),\s*lng:\s*(-?\d+\.?\d*)\s*\}/g;
const coordMatches = content.match(coordRegex);
console.log(`Total coordinate entries: ${coordMatches ? coordMatches.length : 0}`);
