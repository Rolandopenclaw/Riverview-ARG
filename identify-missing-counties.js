// Extract county data structure
const fs = require('fs');

// Read the file
const data = fs.readFileSync('src/lib/counties-data.ts', 'utf8');

// Find all county objects between export const counties: CountyData[] = [ and the closing ];
const exportMatch = data.match(/export const counties: CountyData\[\] = (\[[\s\S]*\]);/);

if (!exportMatch) {
  console.log('Could not find counties array');
  process.exit(1);
}

const arrayContent = exportMatch[1];

// Split by county objects (look for id: pattern)
const counties = [];
const countyRegex = /\{\s*id:\s*"([^"]+)"/g;
let match;

while ((match = countyRegex.exec(arrayContent)) !== null) {
  const id = match[1];
  const startPos = match.index;

  // Find the closing brace for this county object
  let braceCount = 0;
  let inObject = false;
  let endPos = startPos;

  for (let i = startPos; i < arrayContent.length; i++) {
    if (arrayContent[i] === '{') {
      braceCount++;
      inObject = true;
    } else if (arrayContent[i] === '}') {
      braceCount--;
      if (braceCount === 0 && inObject) {
        endPos = i;
        break;
      }
    }
  }

  // Extract the county object content
  const countyContent = arrayContent.substring(startPos, endPos + 1);

  // Check if it has surplusStats
  const hasSurplusStats = countyContent.includes('surplusStats:');

  // Extract name
  const nameMatch = countyContent.match(/name:\s*"([^"]+)"/);
  const name = nameMatch ? nameMatch[1] : 'Unknown';

  // Extract population for calculating stats
  const popMatch = countyContent.match(/population:\s*(\d+)/);
  const population = popMatch ? parseInt(popMatch[1]) : 0;

  counties.push({
    id,
    name,
    population,
    hasSurplusStats
  });
}

// Sort and display
const withStats = counties.filter(c => c.hasSurplusStats);
const withoutStats = counties.filter(c => !c.hasSurplusStats);

console.log('='.repeat(70));
console.log(`TOTAL COUNTIES: ${counties.length}`);
console.log(`WITH surplusStats: ${withStats.length}`);
console.log(`WITHOUT surplusStats: ${withoutStats.length}`);
console.log('='.repeat(70));

console.log('\nCOUNTIES MISSING SURPLUS STATS:\n');
withoutStats.forEach(c => {
  console.log(`  ${c.id.padEnd(20)} | ${c.name.padEnd(30)} | Pop: ${c.population.toLocaleString()}`);
});

console.log('\n\nCOUNTIES WITH SURPLUS STATS:\n');
withStats.slice(0, 20).forEach(c => {
  console.log(`  ${c.id.padEnd(20)} | ${c.name.padEnd(30)} | Pop: ${c.population.toLocaleString()}`);
});
if (withStats.length > 20) {
  console.log(`  ... and ${withStats.length - 20} more`);
}
