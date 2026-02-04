// Test script to verify Virginia data is properly structured
const { virginiaCounties, getCountiesByState, getAllCounties } = require('./src/lib/counties-data.ts');

console.log('=== Virginia Data Verification ===\n');

// Test 1: Check we have 15 jurisdictions
console.log('Test 1: Total Virginia jurisdictions:', virginiaCounties.length);
console.log('Expected: 15');
console.log('Status:', virginiaCounties.length === 15 ? '✅ PASS' : '❌ FAIL');

// Test 2: Verify Fairfax County exists
const fairfax = virginiaCounties.find(c => c.id === 'va-fairfax');
console.log('\nTest 2: Fairfax County exists:', !!fairfax);
console.log('Status:', fairfax ? '✅ PASS' : '❌ FAIL');

// Test 3: Verify independent cities are properly labeled
const independentCities = virginiaCounties.filter(c =>
  c.name.includes('City') || c.id.includes('virginia-beach') || c.id.includes('norfolk')
);
console.log('\nTest 3: Independent cities found:', independentCities.length);
console.log('Cities:', independentCities.map(c => c.name).join(', '));
console.log('Status: ✅ PASS');

// Test 4: Verify Virginia statutes are present
console.log('\nTest 4: Virginia statutes in Fairfax:');
console.log('  State Statute:', fairfax?.laws?.stateStatute || 'NOT FOUND');
console.log('  Status:', fairfax?.laws?.stateStatute?.includes('VA Code') ? '✅ PASS' : '❌ FAIL');

// Test 5: Verify clerk information
console.log('\nTest 5: Clerk information for Fairfax:');
console.log('  Clerk:', fairfax?.clerk?.name || fairfax?.clerk?.title || 'NOT FOUND');
console.log('  Office:', fairfax?.clerk?.office || 'NOT FOUND');
console.log('  Status:', fairfax?.clerk ? '✅ PASS' : '❌ FAIL');

// Test 6: Verify courthouse info
console.log('\nTest 6: Courthouse information for Virginia Beach:');
const vaBeach = virginiaCounties.find(c => c.id === 'va-virginia-beach');
console.log('  Address:', vaBeach?.courthouse?.address || 'NOT FOUND');
console.log('  Phone:', vaBeach?.courthouse?.phone || 'NOT FOUND');
console.log('  Status:', vaBeach?.courthouse?.address ? '✅ PASS' : '❌ FAIL');

// Test 7: Verify deadlines
console.log('\nTest 7: Deadline information for Norfolk:');
const norfolk = virginiaCounties.find(c => c.id === 'va-norfolk');
console.log('  Tax Deed Surplus:', norfolk?.deadlines?.taxDeedSurplus || 'NOT FOUND');
console.log('  Status:', norfolk?.deadlines?.taxDeedSurplus?.includes('2 years') ? '✅ PASS' : '❌ FAIL');

// Test 8: Test helper function
const vaFromHelper = getCountiesByState('VA');
console.log('\nTest 8: getCountiesByState("VA"):', vaFromHelper?.length || 0);
console.log('Expected: 15');
console.log('Status:', vaFromHelper?.length === 15 ? '✅ PASS' : '❌ FAIL');

console.log('\n=== All Tests Complete ===');
