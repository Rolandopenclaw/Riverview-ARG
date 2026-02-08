/**
 * Feature #32: Test N8N Environment Variables Access in API Route
 *
 * This script tests that the API route can access the environment variables
 */

const testMessage = {
  message: "Test message to verify N8N environment variables",
  sessionId: "test_session_" + Date.now(),
  visitorName: "Test User",
  visitorEmail: "test@example.com"
};

console.log('Testing N8N environment variables access in API route...\n');

fetch('http://localhost:3000/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(testMessage)
})
.then(response => {
  console.log(`Response Status: ${response.status} ${response.statusText}`);
  return response.json();
})
.then(data => {
  console.log('\nResponse Data:');
  console.log(JSON.stringify(data, null, 2));

  if (data.success) {
    console.log('\n✅ SUCCESS: API route can access environment variables');
    console.log('   The request was processed and N8N webhook was called');
  } else {
    console.log('\n⚠️  API returned success: false');
    if (data.error) {
      console.log(`   Error: ${data.error}`);
    }
    if (data.error && data.error.includes('not configured')) {
      console.log('\n❌ FAILED: Environment variables not accessible in API route');
      process.exit(1);
    }
  }
})
.catch(error => {
  console.error('\n❌ Error testing API:', error.message);
  process.exit(1);
});
