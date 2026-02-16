/**
 * Script to verify all counties have valid coordinates
 * Reads counties-data.ts and validates all coordinate entries
 */

const fs = require('fs');
const path = require('path');

// Read the counties data file
const countiesFilePath = path.join(__dirname, '../src/lib/counties-data.ts');
const content = fs.readFileSync(countiesFilePath, 'utf-8');

// Find all state-based county arrays
const stateArrays = [
  'floridaCounties',
  'texasCounties',
  'georgiaCounties',
  'alabamaCounties',
  'northCarolinaCounties',
  'tennesseeCounties',
  'californiaCounties',
  'coloradoCounties',
  'louisianaCounties',
  'virginiaCounties',
  'southCarolinaCounties',
  'ohioCounties'
];

let totalCounties = 0;
let invalidCounties = 0;
const issues = [];
const allCounties = [];

// Find all coordinate entries in the entire file
const coordinateRegex = /name:\s*['"]([^'"]+)['"][\s\S]*?state:\s*['"]([^'"]+)['"][\s\S]*?geography:\s*\{[^}]*coordinates:\s*\{\s*lat:\s*(-?\d+\.?\d*),\s*lng:\s*(-?\d+\.?\d*)\s*\}/g;

let match;
while ((match = coordinateRegex.exec(content)) !== null) {
  totalCounties++;
  const countyName = match[1];
  const state = match[2];
  const lat = parseFloat(match[3]);
  const lng = parseFloat(match[4]);

  const county = {
    name: countyName,
    state: state,
    lat: lat,
    lng: lng,
    isValid: true
  };

  allCounties.push(county);

  // Validate latitude
  if (isNaN(lat) || lat < -90 || lat > 90) {
    invalidCounties++;
    issues.push(`${countyName}, ${state}: Invalid latitude ${lat}`);
    county.isValid = false;
  }

  // Validate longitude
  if (isNaN(lng) || lng < -180 || lng > 180) {
    invalidCounties++;
    issues.push(`${countyName}, ${state}: Invalid longitude ${lng}`);
    county.isValid = false;
  }
}

// Check for null or undefined coordinates
const nullCoordRegex = /name:\s*['"]([^'"]+)['"][\s\S]*?state:\s*['"]([^'"]+)['"][\s\S]*?coordinates:\s*(null|undefined)/gi;
let nullMatch;
while ((nullMatch = nullCoordRegex.exec(content)) !== null) {
  totalCounties++;
  const countyName = nullMatch[1];
  const state = nullMatch[2];
  const value = nullMatch[3];
  issues.push(`${countyName}, ${state}: Coordinate value is ${value}`);
  invalidCounties++;
}

// Group by state
const countiesByState = {};
allCounties.forEach(county => {
  if (!countiesByState[county.state]) {
    countiesByState[county.state] = [];
  }
  countiesByState[county.state].push(county);
});

console.log('\n=== County Coordinate Validation Report ===\n');
console.log(`Total counties found with coordinates: ${totalCounties}`);
console.log(`Counties with invalid coordinates: ${invalidCounties}`);
console.log(`Validation rate: ${((totalCounties - invalidCounties) / totalCounties * 100).toFixed(1)}%\n`);

// Show breakdown by state
console.log('=== Counties by State ===\n');
Object.keys(countiesByState).sort().forEach(state => {
  const counties = countiesByState[state];
  const invalid = counties.filter(c => !c.isValid).length;
  console.log(`${state}: ${counties.length} counties ${invalid > 0 ? `(${invalid} invalid) ❌` : '✅'}`);
});

if (issues.length > 0) {
  console.log('\n❌ Issues Found:\n');
  issues.forEach(issue => console.log(`  - ${issue}`));
} else {
  console.log('\n✅ All county coordinates are valid!\n');
}

// Show sample of verified counties from each state
console.log('\n=== Sample Verified Counties ===\n');
Object.keys(countiesByState).sort().forEach(state => {
  const counties = countiesByState[state];
  console.log(`${state} (first 3):`);
  counties.slice(0, 3).forEach(county => {
    console.log(`  ${county.name}: ${county.lat}, ${county.lng} ${county.isValid ? '✅' : '❌'}`);
  });
  console.log('');
});

// Final summary
console.log('=== Summary ===\n');
console.log(`Total counties processed: ${totalCounties}`);
console.log(`Valid coordinates: ${totalCounties - invalidCounties}`);
console.log(`Invalid coordinates: ${invalidCounties}`);

if (invalidCounties === 0) {
  console.log('\n✅ SUCCESS: All counties have valid coordinates!\n');
  process.exit(0);
} else {
  console.log(`\n❌ FAILURE: ${invalidCounties} counties have invalid coordinates\n`);
  process.exit(1);
}
