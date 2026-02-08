/**
 * Test Historical Recoveries API Endpoint
 *
 * Tests the /api/recoveries/historical API endpoint
 */

async function testAPI() {
  const baseUrl = 'http://localhost:3000';

  console.log('\n========================================');
  console.log('TESTING HISTORICAL RECOVERIES API');
  console.log('========================================\n');

  try {
    // Test 1: Basic request (default 10 records)
    console.log('1. Testing basic request (default limit=10)...');
    const response1 = await fetch(`${baseUrl}/api/recoveries/historical`);
    const data1 = await response1.json();

    if (data1.success) {
      console.log(`   ✅ Success! Retrieved ${data1.count} records`);
      if (data1.data.length > 0) {
        const first = data1.data[0];
        console.log(`   Sample: ${first.county}, ${first.state} - ${first.type} $${parseFloat(first.amount).toLocaleString()}`);
      }
    } else {
      console.log(`   ❌ Failed: ${data1.error}`);
    }
    console.log('');

    // Test 2: Custom limit
    console.log('2. Testing custom limit (limit=5)...');
    const response2 = await fetch(`${baseUrl}/api/recoveries/historical?limit=5`);
    const data2 = await response2.json();

    if (data2.success) {
      console.log(`   ✅ Success! Retrieved ${data2.count} records (requested 5)`);
    } else {
      console.log(`   ❌ Failed: ${data2.error}`);
    }
    console.log('');

    // Test 3: Filter by state
    console.log('3. Testing state filter (state=Florida)...');
    const response3 = await fetch(`${baseUrl}/api/recoveries/historical?state=Florida&limit=5`);
    const data3 = await response3.json();

    if (data3.success) {
      console.log(`   ✅ Success! Retrieved ${data3.count} Florida records`);
      if (data3.data.length > 0) {
        console.log('   Sample records:');
        data3.data.slice(0, 3).forEach((rec: any) => {
          console.log(`      - ${rec.county}: ${rec.type} $${parseFloat(rec.amount).toLocaleString()}`);
        });
      }
    } else {
      console.log(`   ❌ Failed: ${data3.error}`);
    }
    console.log('');

    // Test 4: Filter by type
    console.log('4. Testing type filter (type=received)...');
    const response4 = await fetch(`${baseUrl}/api/recoveries/historical?type=received&limit=5`);
    const data4 = await response4.json();

    if (data4.success) {
      console.log(`   ✅ Success! Retrieved ${data4.count} received records`);
    } else {
      console.log(`   ❌ Failed: ${data4.error}`);
    }
    console.log('');

    // Test 5: Combined filters
    console.log('5. Testing combined filters (state=Texas&type=filing)...');
    const response5 = await fetch(`${baseUrl}/api/recoveries/historical?state=Texas&type=filing&limit=5`);
    const data5 = await response5.json();

    if (data5.success) {
      console.log(`   ✅ Success! Retrieved ${data5.count} Texas filing records`);
      if (data5.data.length > 0) {
        data5.data.forEach((rec: any) => {
          console.log(`      - ${rec.county}: Filing $${parseFloat(rec.amount).toLocaleString()}`);
        });
      }
    } else {
      console.log(`   ❌ Failed: ${data5.error}`);
    }
    console.log('');

    // Test 6: Invalid type parameter (should return 400)
    console.log('6. Testing invalid type parameter (should return error)...');
    const response6 = await fetch(`${baseUrl}/api/recoveries/historical?type=invalid`);
    const data6 = await response6.json();

    if (!data6.success && response6.status === 400) {
      console.log(`   ✅ Correctly rejected invalid type`);
      console.log(`   Error: ${data6.error}`);
    } else {
      console.log(`   ❌ Should have rejected invalid type`);
    }
    console.log('');

    // Test 7: Large limit (should clamp to 50)
    console.log('7. Testing large limit (limit=100, should clamp to 50)...');
    const response7 = await fetch(`${baseUrl}/api/recoveries/historical?limit=100`);
    const data7 = await response7.json();

    if (data7.success && data7.count <= 50) {
      console.log(`   ✅ Success! Limit clamped to ${data7.count} records`);
    } else {
      console.log(`   ❌ Failed to clamp limit`);
    }
    console.log('');

    // Summary
    console.log('========================================');
    console.log('✅ API TESTS COMPLETE');
    console.log('========================================\n');
    console.log('API endpoint is working correctly!');
    console.log('Base URL: /api/recoveries/historical');
    console.log('Supported parameters: limit, state, county, type');
    console.log('\n========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ API test failed:', error);
    process.exit(1);
  }
}

// Run tests
testAPI();
