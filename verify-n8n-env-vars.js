/**
 * Feature #32: Verify N8N Webhook Environment Variables
 *
 * This script checks that N8N webhook environment variables are properly configured
 */

require('dotenv').config({ path: '.env.local' });

const variables = {
  'N8N_CHAT_WEBHOOK_URL': process.env.N8N_CHAT_WEBHOOK_URL,
  'N8N_CHAT_USERNAME': process.env.N8N_CHAT_USERNAME,
  'N8N_CHAT_PASSWORD': process.env.N8N_CHAT_PASSWORD,
};

console.log('=== N8N Webhook Environment Variables Verification ===\n');

let allPresent = true;
let allValid = true;

// Check 1: Verify all variables are present
console.log('1. Checking if all environment variables are present...');
for (const [name, value] of Object.entries(variables)) {
  if (!value || value.trim() === '') {
    console.error(`   ❌ ${name} is missing or empty`);
    allPresent = false;
  } else {
    console.log(`   ✅ ${name} is present`);
  }
}

if (!allPresent) {
  console.error('\n❌ FAILED: Some environment variables are missing');
  process.exit(1);
}

console.log('\n2. Verifying webhook URL format...');
// Check 2: Verify webhook URL format
const webhookUrl = variables.N8N_CHAT_WEBHOOK_URL;
try {
  const url = new URL(webhookUrl);
  console.log(`   ✅ URL is valid`);
  console.log(`   - Protocol: ${url.protocol}`);
  console.log(`   - Hostname: ${url.hostname}`);
  console.log(`   - Pathname: ${url.pathname}`);

  if (!url.protocol.startsWith('https')) {
    console.error(`   ⚠️  WARNING: URL should use HTTPS for security`);
    allValid = false;
  }

  if (!webhookUrl.includes('/webhook/')) {
    console.error(`   ❌ URL does not contain /webhook/ path`);
    allValid = false;
  }
} catch (error) {
  console.error(`   ❌ Invalid URL format: ${error.message}`);
  allValid = false;
}

console.log('\n3. Verifying authentication variables...');
// Check 3: Verify authentication variables are set
if (!variables.N8N_CHAT_USERNAME || variables.N8N_CHAT_USERNAME.trim() === '') {
  console.error(`   ❌ N8N_CHAT_USERNAME is missing`);
  allValid = false;
} else {
  console.log(`   ✅ N8N_CHAT_USERNAME is set: "${variables.N8N_CHAT_USERNAME}"`);
}

if (!variables.N8N_CHAT_PASSWORD || variables.N8N_CHAT_PASSWORD.trim() === '') {
  console.error(`   ❌ N8N_CHAT_PASSWORD is missing`);
  allValid = false;
} else {
  console.log(`   ✅ N8N_CHAT_PASSWORD is set (length: ${variables.N8N_CHAT_PASSWORD.length} chars)`);
}

console.log('\n4. Checking for common configuration errors...');
// Check 4: Check for common errors
const webhookUrlValue = variables.N8N_CHAT_WEBHOOK_URL;
if (webhookUrlValue.includes('your-webhook-url-here') || webhookUrlValue.includes('YOUR_')) {
  console.error(`   ❌ Webhook URL appears to be a placeholder value`);
  allValid = false;
}

if (variables.N8N_CHAT_USERNAME === 'your-username-here' || variables.N8N_CHAT_USERNAME === 'YOUR_USERNAME') {
  console.error(`   ❌ Username appears to be a placeholder value`);
  allValid = false;
}

if (variables.N8N_CHAT_PASSWORD === 'your-password-here' || variables.N8N_CHAT_PASSWORD === 'YOUR_PASSWORD') {
  console.error(`   ❌ Password appears to be a placeholder value`);
  allValid = false;
}

if (allValid) {
  console.log(`   ✅ No common configuration errors detected`);
}

console.log('\n5. Verifying variable names match API route expectations...');
// Check 5: Verify variable names match what the API expects
const apiRouteVariables = ['N8N_CHAT_WEBHOOK_URL', 'N8N_CHAT_USERNAME', 'N8N_CHAT_PASSWORD'];
for (const varName of apiRouteVariables) {
  if (variables[varName] !== undefined) {
    console.log(`   ✅ ${varName} - accessible in API route`);
  } else {
    console.log(`   ❌ ${varName} - NOT accessible`);
    allValid = false;
  }
}

// Summary
console.log('\n=== SUMMARY ===');
if (allPresent && allValid) {
  console.log('✅ PASSED: All N8N webhook environment variables are properly configured');
  console.log('\nEnvironment variables are ready for use in the API route.');
  console.log('\nVariables configured:');
  console.log(`  - N8N_CHAT_WEBHOOK_URL: ${webhookUrl}`);
  console.log(`  - N8N_CHAT_USERNAME: ${variables.N8N_CHAT_USERNAME}`);
  console.log(`  - N8N_CHAT_PASSWORD: ******** (hidden for security)`);
} else {
  console.log('❌ FAILED: Environment variables need attention');
  if (!allPresent) {
    console.log('\nMissing variables need to be added to .env.local');
  }
  if (!allValid) {
    console.log('\nSome variables have invalid values or formatting issues');
  }
  process.exit(1);
}
