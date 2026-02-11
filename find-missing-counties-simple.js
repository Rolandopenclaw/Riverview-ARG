const fs = require('fs');

const data = fs.readFileSync('src/lib/counties-data.ts', 'utf8');
const lines = data.split('\n');

const counties = [];
let currentCounty = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Start of a county object
  if (line.includes('  {') && !line.includes('surplusStats') && !line.includes('courthouse')) {
    // Previous line might have id
    if (i > 0 && lines[i-1].includes('id:')) {
      if (currentCounty) {
        counties.push(currentCounty);
      }
      const idMatch = lines[i-1].match(/id: "([^"]+)"/);
      currentCounty = {
        id: idMatch ? idMatch[1] : 'unknown',
        name: '',
        hasSurplusStats: false
      };
    }
  }

  // Extract name
  if (currentCounty && line.includes('name:')) {
    const nameMatch = line.match(/name: "([^"]+)"/);
    if (nameMatch) {
      currentCounty.name = nameMatch[1];
    }
  }

  // Check for surplusStats in current county
  if (currentCounty && line.includes('surplusStats:')) {
    currentCounty.hasSurplusStats = true;
  }
}

// Add last county
if (currentCounty) {
  counties.push(currentCounty);
}

// Filter and display
const withStats = counties.filter(c => c.hasSurplusStats);
const withoutStats = counties.filter(c => !c.hasSurplusStats);

console.log('='.repeat(80));
console.log(`TOTAL COUNTIES FOUND: ${counties.length}`);
console.log(`WITH surplusStats: ${withStats.length}`);
console.log(`WITHOUT surplusStats: ${withoutStats.length}`);
console.log('='.repeat(80));

if (withoutStats.length > 0) {
  console.log('\nCOUNTIES MISSING SURPLUS STATS:\n');
  withoutStats.forEach(c => {
    console.log(`  ${c.id.padEnd(20)} | ${c.name}`);
  });
}

console.log('\n\nSAMPLE COUNTIES WITH SURPLUS STATS:\n');
withStats.slice(0, 10).forEach(c => {
  console.log(`  ${c.id.padEnd(20)} | ${c.name}`);
});
