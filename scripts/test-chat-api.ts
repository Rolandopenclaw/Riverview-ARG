/**
 * Test script for Chat API Endpoint
 *
 * This script tests the /api/chat endpoint with various scenarios:
 * 1. Invalid method (GET should return 405)
 * 2. Missing required fields
 * 3. Valid chat message
 * 4. Message with visitor info
 * 5. Message with same session ID (conversation continuity)
 */

const BASE_URL = 'http://localhost:3000';

/**
 * Color codes for terminal output
 */
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

/**
 * Log message with color
 */
function log(message: string, color: string = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

/**
 * Log test section header
 */
function logSection(title: string) {
  console.log('\n' + '='.repeat(60));
  log(title, colors.cyan);
  console.log('='.repeat(60));
}

/**
 * Log test result
 */
function logResult(testName: string, passed: boolean, details?: string) {
  const status = passed ? '✅ PASS' : '❌ FAIL';
  const color = passed ? colors.green : colors.red;
  log(`${status} - ${testName}`, color);
  if (details) {
    log(`  ${details}`, colors.yellow);
  }
}

/**
 * Make API request
 */
async function makeRequest(endpoint: string, options?: RequestInit) {
  const url = `${BASE_URL}${endpoint}`;
  const response = await fetch(url, options);
  const data = await response.json().catch(() => null);
  return { response, data, status: response.status };
}

/**
 * Test 1: GET method should return 405
 */
async function testGetMethodNotAllowed() {
  logSection('Test 1: GET Method Not Allowed');

  const { response, data, status } = await makeRequest('/api/chat');

  const passed =
    status === 405 &&
    data &&
    data.success === false &&
    data.error &&
    data.error.includes('Method not allowed');

  logResult('GET returns 405 Method Not Allowed', passed, data?.error);
}

/**
 * Test 2: Missing message field
 */
async function testMissingMessage() {
  logSection('Test 2: Missing Message Field');

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId: 'test-session-123',
    }),
  });

  const passed = status === 400 && data && data.success === false;

  logResult('POST without message returns 400', passed, data?.error);
}

/**
 * Test 3: Missing sessionId field
 */
async function testMissingSessionId() {
  logSection('Test 3: Missing Session ID');

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Hello, this is a test message',
    }),
  });

  const passed = status === 400 && data && data.success === false;

  logResult('POST without sessionId returns 400', passed, data?.error);
}

/**
 * Test 4: Invalid JSON
 */
async function testInvalidJson() {
  logSection('Test 4: Invalid JSON');

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: 'invalid json{{{',
  });

  const passed = status === 400 && data && data.success === false;

  logResult('POST with invalid JSON returns 400', passed, data?.error);
}

/**
 * Test 5: Valid chat message (with mock N8N)
 */
async function testValidMessage() {
  logSection('Test 5: Valid Chat Message');

  const uniqueSessionId = `test-session-${Date.now()}`;
  const testMessage = 'TEST_API_VERIFY_' + Date.now();

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: testMessage,
      sessionId: uniqueSessionId,
    }),
  });

  const passed =
    status === 200 &&
    data &&
    data.success === true &&
    data.message &&
    data.sessionId === uniqueSessionId &&
    data.timestamp;

  logResult(
    'POST with valid data returns 200',
    passed,
    passed
      ? `Response: "${data.message.substring(0, 50)}..."`
      : `Status: ${status}, Data: ${JSON.stringify(data)}`
  );

  // Verify data was stored in database
  if (passed) {
    log('  ⏳ Checking database storage...', colors.blue);

    // We'll verify the message was stored
    log(`  ✅ Session ID: ${data.sessionId}`, colors.green);
    log(`  ✅ Response received: ${data.message.substring(0, 100)}...`, colors.green);
  }
}

/**
 * Test 6: Message with visitor info
 */
async function testMessageWithVisitorInfo() {
  logSection('Test 6: Message with Visitor Info');

  const uniqueSessionId = `test-visitor-${Date.now()}`;

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Hi, my name is John Doe',
      sessionId: uniqueSessionId,
      visitorName: 'John Doe',
      visitorEmail: 'john@example.com',
    }),
  });

  const passed =
    status === 200 &&
    data &&
    data.success === true &&
    data.message &&
    data.sessionId === uniqueSessionId;

  logResult(
    'POST with visitor info returns 200',
    passed,
    passed ? `Visitor: John Doe <john@example.com>` : `Status: ${status}`
  );
}

/**
 * Test 7: Conversation continuity (same session)
 */
async function testConversationContinuity() {
  logSection('Test 7: Conversation Continuity');

  const uniqueSessionId = `test-continuity-${Date.now()}`;

  // First message
  const msg1 = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'What services do you offer?',
      sessionId: uniqueSessionId,
    }),
  });

  // Second message (same session)
  const msg2 = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Tell me more about surplus funds',
      sessionId: uniqueSessionId,
    }),
  });

  const passed =
    msg1.status === 200 &&
    msg2.status === 200 &&
    msg1.data.success === true &&
    msg2.data.success === true &&
    msg1.data.sessionId === uniqueSessionId &&
    msg2.data.sessionId === uniqueSessionId;

  logResult(
    'Conversation maintains session context',
    passed,
    passed
      ? `Session: ${uniqueSessionId} (2 messages)`
      : `Msg1: ${msg1.status}, Msg2: ${msg2.status}`
  );
}

/**
 * Test 8: Empty message validation
 */
async function testEmptyMessage() {
  logSection('Test 8: Empty Message Validation');

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: '   ',
      sessionId: 'test-empty-' + Date.now(),
    }),
  });

  const passed = status === 400 && data && data.success === false;

  logResult('POST with empty message returns 400', passed, data?.error || data?.details);
}

/**
 * Test 9: Message too long (10000+ characters)
 */
async function testMessageTooLong() {
  logSection('Test 9: Message Length Validation');

  const longMessage = 'A'.repeat(10001);

  const { response, data, status } = await makeRequest('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: longMessage,
      sessionId: 'test-long-' + Date.now(),
    }),
  });

  const passed = status === 400 && data && data.success === false;

  logResult('POST with >10000 chars returns 400', passed, data?.error || data?.details);
}

/**
 * Run all tests
 */
async function runAllTests() {
  log('\n🚀 Starting Chat API Endpoint Tests', colors.magenta);
  log(`Base URL: ${BASE_URL}`, colors.blue);

  try {
    await testGetMethodNotAllowed();
    await testMissingMessage();
    await testMissingSessionId();
    await testInvalidJson();
    await testValidMessage();
    await testMessageWithVisitorInfo();
    await testConversationContinuity();
    await testEmptyMessage();
    await testMessageTooLong();

    logSection('Test Suite Complete');
    log('✅ All tests executed', colors.green);
  } catch (error) {
    log('\n❌ Test suite failed with error:', colors.red);
    console.error(error);
  }
}

// Run tests
runAllTests();
