const fs = require('fs');

const content = fs.readFileSync('src/lib/counties-data.ts', 'utf8');

const states = [
  'florida',
  'texas',
  'georgia',
  'alabama',
  'northCarolina',
  'tennessee',
  'california',
  'colorado',
  'louisiana',
  'virginia',
  'southCarolina',
  'ohio'
];

console.log('Counties in counties-data.ts:\n');

let total = 0;

states.forEach(state => {
  const pattern = `export const ${state}Counties:`;
  const startIndex = content.indexOf(pattern);

  if (startIndex === -1) {
    console.log(`${state}: NOT FOUND`);
    return;
  }

  // Find the next export or end of file
  let endIndex = content.indexOf('\nexport const', startIndex + 1);
  if (endIndex === -1) endIndex = content.length;

  const section = content.slice(startIndex, endIndex);
  const countyCount = (section.match(/\bid:/g) || []).length;

  console.log(`${state}: ${countyCount}`);
  total += countyCount;
});

console.log(`\nTotal: ${total}`);
