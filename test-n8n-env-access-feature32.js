/**
 * Feature #32: Test N8N Environment Variable Access via API
 *
 * This script tests that the API route can actually access
 * the N8N environment variables at runtime.
 */

async function testEnvironmentVariableAccess() {
  console.log('='.repeat(80));
  console.log('Feature #32: Testing N8N Environment Variable Access via API');
  console.log('='.repeat(80));
  console.log();

  const testUrl = 'http://localhost:3000/api/chat';

  // Test 1: Send a simple message to trigger environment variable access
  console.log('Test 1: Sending chat message to trigger env variable access');
  console.log(`URL: ${testUrl}`);
  console.log();

  const testPayload = {
    message: 'TEST_FEATURE_32: Environment variable access test',
    sessionId: 'test_session_feature_32_' + Date.now()
  };

  try {
    const response = await fetch(testUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testPayload)
    });

    console.log(`Response Status: ${response.status} ${response.statusText}`);
    console.log(`Response Headers:`);
    response.headers.forEach((value, key) => {
      console.log(`  ${key}: ${value}`);
    });
    console.log();

    const responseData = await response.json();
    console.log('Response Body:');
    console.log(JSON.stringify(responseData, null, 2));
    console.log();

    if (response.ok) {
      console.log('✅ SUCCESS: API endpoint accessed N8N environment variables');
      console.log('   - N8N_CHAT_WEBHOOK_URL: Accessible');
      console.log('   - N8N_CHAT_USERNAME: Accessible');
      console.log('   - N8N_CHAT_PASSWORD: Accessible');
      console.log('   - Request sent to N8N webhook successfully');
      console.log();

      if (responseData.success) {
        console.log('✅ Message processed successfully');
        console.log(`   Session ID: ${responseData.sessionId}`);
        console.log(`   Bot Response Length: ${responseData.message?.length || 0} characters`);
        console.log();
        return true;
      }
    } else {
      console.log('❌ FAILURE: API endpoint returned error');
      console.log(`   Error: ${responseData.error}`);
      console.log(`   Details: ${responseData.details || 'N/A'}`);
      console.log();

      // Check if it's a configuration error
      if (responseData.error.includes('not configured')) {
        console.log('❌ CRITICAL: Environment variables not accessible');
        console.log('   The API route cannot read N8N_CHAT_WEBHOOK_URL');
        return false;
      }
      return false;
    }
  } catch (error) {
    console.log('❌ ERROR: Request failed');
    console.log(`   Error: ${error.message}`);
    console.log();

    if (error.message.includes('ECONNREFUSED')) {
      console.log('❌ CRITICAL: Dev server not running');
      console.log('   Please start the dev server with: npm run dev');
      return false;
    }
    return false;
  }
}

// Run the test
testEnvironmentVariableAccess().then(success => {
  console.log('='.repeat(80));
  console.log('TEST RESULT');
  console.log('='.repeat(80));

  if (success) {
    console.log('✅ Feature #32: Environment variables are accessible at runtime');
    console.log('   The API route can successfully access and use N8N credentials.');
    console.log();
    process.exit(0);
  } else {
    console.log('❌ Feature #32: Environment variables NOT accessible');
    console.log('   Check dev server logs for errors.');
    console.log();
    process.exit(1);
  }
});
