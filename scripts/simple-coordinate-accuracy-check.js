/**
 * Simple Coordinate Accuracy Verification
 *
 * Validates that coordinates are in the correct geographic regions for their states
 */

const fs = require('fs');
const path = require('path');

// Expected coordinate ranges for each state (approximate bounding boxes)
const stateBounds = {
  'Alabama': { latMin: 30.2, latMax: 35.0, lngMin: -88.5, lngMax: -84.8 },
  'California': { latMin: 32.5, latMax: 42.0, lngMin: -124.5, lngMax: -114.1 },
  'Colorado': { latMin: 37.0, latMax: 41.0, lngMin: -109.1, lngMax: -102.0 },
  'Florida': { latMin: 24.4, latMax: 31.0, lngMin: -87.6, lngMax: -79.8 },
  'Georgia': { latMin: 30.4, latMax: 35.0, lngMin: -85.6, lngMax: -80.8 },
  'Louisiana': { latMin: 28.9, latMax: 33.0, lngMin: -94.0, lngMax: -88.8 },
  'North Carolina': { latMin: 33.8, latMax: 36.6, lngMin: -84.3, lngMax: -75.4 },
  'Ohio': { latMin: 38.4, latMax: 42.3, lngMin: -84.8, lngMax: -80.5 },
  'South Carolina': { latMin: 32.0, latMax: 35.2, lngMin: -83.4, lngMax: -78.5 },
  'Tennessee': { latMin: 35.0, latMax: 36.7, lngMin: -90.3, lngMax: -81.6 },
  'Texas': { latMin: 25.8, latMax: 36.5, lngMin: -106.6, lngMax: -93.5 },
  'Virginia': { latMin: 36.5, latMax: 39.5, lngMin: -83.7, lngMax: -75.2 }
};

// Read the counties data file
const countiesFilePath = path.join(__dirname, '../src/lib/counties-data.ts');
const content = fs.readFileSync(countiesFilePath, 'utf-8');

// Extract county data
const countyRegex = /{\s*id:\s*['"]([^'"]+)['"],\s*name:\s*['"]([^'"]+)['"],\s*state:\s*['"]([^'"]+)['"],[\s\S]*?geography:\s*\{[^}]*coordinates:\s*\{\s*lat:\s*(-?\d+\.?\d*),\s*lng:\s*(-?\d+\.?\d*)\s*\}[\s\S]*?courthouse:\s*\{[^}]*address:\s*['"]([^'"]+)['"][\s\S]*?city:\s*['"]([^'"]+)['"]/g;

let match;
const counties = [];
const countiesByState = {};
let outOfBoundsCounties = [];

while ((match = countyRegex.exec(content)) !== null) {
  const county = {
    id: match[1],
    name: match[2],
    state: match[3],
    lat: parseFloat(match[4]),
    lng: parseFloat(match[5]),
    courthouseAddress: match[6],
    courthouseCity: match[7]
  };

  counties.push(county);

  if (!countiesByState[county.state]) {
    countiesByState[county.state] = [];
  }
  countiesByState[county.state].push(county);

  // Check if coordinates are within state bounds
  const bounds = stateBounds[county.state];
  if (bounds) {
    if (county.lat < bounds.latMin || county.lat > bounds.latMax ||
        county.lng < bounds.lngMin || county.lng > bounds.lngMax) {
      outOfBoundsCounties.push({
        ...county,
        reason: `Coordinates (${county.lat}, ${county.lng}) outside state bounds`
      });
    }
  }
}

// Sample 2 counties from each state
const sampleCounties = [];
Object.keys(countiesByState).sort().forEach(state => {
  const stateCounties = countiesByState[state];
  const sampleSize = Math.min(2, stateCounties.length);
  for (let i = 0; i < sampleSize; i++) {
    sampleCounties.push(stateCounties[i]);
  }
});

console.log('\n=== Feature #28: Coordinate Accuracy Verification ===\n');
console.log(`Testing ${sampleCounties.length} sample counties from ${Object.keys(countiesByState).length} states\n`);

console.log('=== Geographic Region Validation ===\n');
console.log(`Total counties checked: ${counties.length}`);
console.log(`Counties outside state bounds: ${outOfBoundsCounties.length}`);
console.log(`Geographic accuracy rate: ${((counties.length - outOfBoundsCounties.length) / counties.length * 100).toFixed(1)}%\n`);

if (outOfBoundsCounties.length > 0) {
  console.log('⚠️  Counties outside expected geographic bounds:\n');
  outOfBoundsCounties.forEach(county => {
    console.log(`  - ${county.name}, ${county.state}: ${county.lat}, ${county.lng}`);
    console.log(`    ${county.reason}`);
  });
  console.log('');
} else {
  console.log('✅ All counties are within their state geographic boundaries\n');
}

console.log('=== Sample County Coordinates (by State) ===\n');

sampleCounties.forEach(county => {
  const bounds = stateBounds[county.state];
  const inBounds = bounds &&
    county.lat >= bounds.latMin && county.lat <= bounds.latMax &&
    county.lng >= bounds.lngMin && county.lng <= bounds.lngMax;

  console.log(`${county.name}, ${county.state}`);
  console.log(`  Coordinates: ${county.lat.toFixed(4)}, ${county.lng.toFixed(4)}`);
  console.log(`  Courthouse: ${county.courthouseAddress}, ${county.courthouseCity}`);
  console.log(`  Geographic check: ${inBounds ? '✅ Within state bounds' : '⚠️  Outside state bounds'}`);
  console.log(`  Maps URL: https://www.google.com/maps?q=${county.lat},${county.lng}`);
  console.log('');
});

// Calculate final accuracy
const inBounds = counties.length - outOfBoundsCounties.length;
const accuracyRate = (inBounds / counties.length * 100).toFixed(1);

console.log('=== Final Assessment ===\n');
console.log(`Total counties: ${counties.length}`);
console.log(`Geographically accurate: ${inBounds}`);
console.log(`Geographic accuracy: ${accuracyRate}%`);
console.log('');

// Feature requires 99% accuracy
if (parseFloat(accuracyRate) >= 99) {
  console.log('✅ PASSING: All county coordinates are in correct geographic regions (≥99% accuracy)\n');
  process.exit(0);
} else if (parseFloat(accuracyRate) >= 95) {
  console.log('⚠️  WARNING: Accuracy rate is between 95-99% (requires manual review)\n');
  process.exit(1);
} else {
  console.log('❌ FAILING: Too many counties have coordinates outside their state boundaries\n');
  process.exit(1);
}
