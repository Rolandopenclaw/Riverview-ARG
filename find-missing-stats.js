const fs = require('fs');
const content = fs.readFileSync('src/lib/counties-data.ts', 'utf8');

// Simply count occurrences
const surplusMatches = content.match(/surplusStats:/g) || {};
const countyMatches = content.match(/id: "/g) || {};

console.log('Counties WITH surplusStats:', surplusMatches.length);
console.log('Total counties:', countyMatches.length);
console.log('Counties WITHOUT surplusStats:', countyMatches.length - surplusMatches.length);
