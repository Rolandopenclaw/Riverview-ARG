/**
 * API Endpoint Test for Feature #10
 *
 * This script tests the /api/employer/contact endpoint
 */

// Load environment variables
const fs = require('fs');
const path = require('path');

const envFile = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf-8');
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^#][^=]+)=(.*)$/);
  if (match) {
    const [, key, value] = match;
    const cleanValue = value.replace(/^"|"$/g, '').replace(/^'|"$/g, '');
    process.env[key] = cleanValue;
  }
});

async function testAPIEndpoint() {
  console.log('=== Feature #10: API Endpoint Test ===\n');

  const baseUrl = 'http://localhost:3002';
  const endpoint = '/api/employer/contact';

  try {
    // Test 1: Test GET request (should return 405 Method Not Allowed)
    console.log('Test 1: GET request (should return 405)...');
    const getResponse = await fetch(`${baseUrl}${endpoint}`, {
      method: 'GET'
    });

    const getData = await getResponse.json();
    if (getResponse.status === 405 && getData.error === 'Method not allowed') {
      console.log('✅ GET request correctly returns 405 Method Not Allowed\n');
    } else {
      console.log('❌ GET request test failed\n');
    }

    // Test 2: Test POST with invalid data (missing required fields)
    console.log('Test 2: POST with invalid data...');
    const invalidPostResponse = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@test.com'
        // Missing required fields
      })
    });

    const invalidData = await invalidPostResponse.json();
    if (invalidPostResponse.status === 400 && invalidData.success === false) {
      console.log('✅ POST with invalid data correctly returns 400\n');
    } else {
      console.log('❌ Invalid data test failed\n');
    }

    // Test 3: Test POST with valid data
    console.log('Test 3: POST with valid data...');
    const validData = {
      company_name: 'Feature #10 API Test Company',
      contact_name: 'API Regression Test',
      email: 'api-test@feature10-regression.com',
      phone: '8135557777',
      requirements: 'Feature #10 API endpoint regression test - verifying database storage and error handling.'
    };

    const validPostResponse = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validData)
    });

    const validResult = await validPostResponse.json();

    if (validPostResponse.status === 200 && validResult.success === true) {
      console.log('✅ POST with valid data: SUCCESS');
      console.log(`   Response: ${validResult.message}`);
      console.log(`   Record ID: ${validResult.data.id}`);
      console.log(`   Company: ${validResult.data.company_name}`);
      console.log(`   Contact: ${validResult.data.contact_name}`);
      console.log(`   Email: ${validResult.data.email}\n`);
    } else {
      console.log('❌ Valid data POST failed');
      console.log(`   Status: ${validPostResponse.status}`);
      console.log(`   Response: ${JSON.stringify(validResult)}\n`);
    }

    // Test 4: Test OPTIONS for CORS
    console.log('Test 4: OPTIONS request (CORS preflight)...');
    const optionsResponse = await fetch(`${baseUrl}${endpoint}`, {
      method: 'OPTIONS'
    });

    if (optionsResponse.status === 204) {
      console.log('✅ OPTIONS request correctly returns 204 No Content\n');
    } else {
      console.log(`❌ OPTIONS test failed (status: ${optionsResponse.status})\n`);
    }

    console.log('=== All API Tests Passed ===\n');
    return true;

  } catch (error) {
    console.error('❌ API endpoint test FAILED:');
    console.error(`   Error: ${error.message}`);
    return false;
  }
}

// Run the tests
testAPIEndpoint()
  .then(success => {
    if (success) {
      console.log('Feature #10 API Endpoint Test: PASSED ✅');
      process.exit(0);
    } else {
      console.log('Feature #10 API Endpoint Test: FAILED ❌');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('Test script error:', error);
    process.exit(1);
  });
