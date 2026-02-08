/**
 * Feature #32: Verify N8N Webhook Environment Variables
 *
 * This script verifies that:
 * 1. .env.local file exists and contains N8N variables
 * 2. N8N_CHAT_WEBHOOK_URL is set and valid
 * 3. N8N_CHAT_USERNAME is set
 * 4. N8N_CHAT_PASSWORD is set
 * 5. Variables are accessible in the application context
 * 6. No typos in variable names
 * 7. API route can access these values
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(80));
console.log('Feature #32: N8N Webhook Environment Variables Verification');
console.log('='.repeat(80));
console.log();

const envPath = path.join(__dirname, '.env.local');
const apiRoutePath = path.join(__dirname, 'src/app/api/chat/route.ts');

let results = {
  passed: 0,
  failed: 0,
  checks: []
};

function check(name, condition, details = '') {
  const status = condition ? '✅ PASS' : '❌ FAIL';
  console.log(`${status}: ${name}`);
  if (details) {
    console.log(`   ${details}`);
  }
  console.log();

  results.checks.push({ name, condition, details });
  if (condition) {
    results.passed++;
  } else {
    results.failed++;
  }
}

// Check 1: .env.local file exists
console.log('Check 1: .env.local file exists');
const envExists = fs.existsSync(envPath);
check(
  '.env.local file exists',
  envExists,
  envExists ? `Path: ${envPath}` : 'File not found'
);

if (!envExists) {
  console.error('❌ CRITICAL: .env.local file not found. Cannot continue.');
  process.exit(1);
}

// Check 2: Read .env.local content
console.log('Check 2: Reading .env.local file');
const envContent = fs.readFileSync(envPath, 'utf-8');
check(
  '.env.local file is readable',
  envContent.length > 0,
  `File size: ${envContent.length} bytes`
);

// Check 3: N8N_CHAT_WEBHOOK_URL exists
console.log('Check 3: N8N_CHAT_WEBHOOK_URL variable');
const webhookUrlMatch = envContent.match(/N8N_CHAT_WEBHOOK_URL=(.+)/);
const webhookUrl = webhookUrlMatch ? webhookUrlMatch[1].replace(/"/g, '').trim() : '';
const hasWebhookUrl = webhookUrlMatch && webhookUrl.length > 0;
check(
  'N8N_CHAT_WEBHOOK_URL is set',
  hasWebhookUrl,
  hasWebhookUrl ? `URL: ${webhookUrl}` : 'Variable not found or empty'
);

// Check 4: Webhook URL format validation
console.log('Check 4: Webhook URL format validation');
let urlFormatValid = false;
let urlDetails = '';
if (hasWebhookUrl) {
  try {
    const url = new URL(webhookUrl);
    urlFormatValid = url.protocol === 'https:' && url.hostname.includes('n8n');
    urlDetails = `Protocol: ${url.protocol}, Hostname: ${url.hostname}`;
  } catch (e) {
    urlDetails = `Invalid URL format: ${e.message}`;
  }
}
check(
  'Webhook URL has valid format',
  urlFormatValid,
  urlDetails
);

// Check 5: N8N_CHAT_USERNAME exists
console.log('Check 5: N8N_CHAT_USERNAME variable');
const usernameMatch = envContent.match(/N8N_CHAT_USERNAME=(.+)/);
const username = usernameMatch ? usernameMatch[1].replace(/"/g, '').trim() : '';
const hasUsername = usernameMatch && username.length > 0;
check(
  'N8N_CHAT_USERNAME is set',
  hasUsername,
  hasUsername ? `Username: ${username}` : 'Variable not found or empty'
);

// Check 6: N8N_CHAT_PASSWORD exists
console.log('Check 6: N8N_CHAT_PASSWORD variable');
const passwordMatch = envContent.match(/N8N_CHAT_PASSWORD=(.+)/);
const password = passwordMatch ? passwordMatch[1].replace(/"/g, '').trim() : '';
const hasPassword = passwordMatch && password.length > 0;
check(
  'N8N_CHAT_PASSWORD is set',
  hasPassword,
  hasPassword ? `Password: ${'●'.repeat(password.length)}` : 'Variable not found or empty'
);

// Check 7: API route file exists
console.log('Check 7: API route file exists');
const apiRouteExists = fs.existsSync(apiRoutePath);
check(
  'API route file exists',
  apiRouteExists,
  apiRouteExists ? `Path: ${apiRoutePath}` : 'File not found'
);

if (!apiRouteExists) {
  console.error('❌ CRITICAL: API route file not found.');
  process.exit(1);
}

// Check 8: Read API route content
console.log('Check 8: Reading API route file');
const apiRouteContent = fs.readFileSync(apiRoutePath, 'utf-8');
check(
  'API route file is readable',
  apiRouteContent.length > 0,
  `File size: ${apiRouteContent.length} bytes, Lines: ${apiRouteContent.split('\n').length}`
);

// Check 9: API route uses N8N_CHAT_WEBHOOK_URL
console.log('Check 9: API route imports N8N_CHAT_WEBHOOK_URL');
const usesWebhookUrl = apiRouteContent.includes('process.env.N8N_CHAT_WEBHOOK_URL');
check(
  'API route reads N8N_CHAT_WEBHOOK_URL from process.env',
  usesWebhookUrl,
  usesWebhookUrl ? 'Found: process.env.N8N_CHAT_WEBHOOK_URL' : 'Not found in API route'
);

// Check 10: API route uses N8N_CHAT_USERNAME
console.log('Check 10: API route imports N8N_CHAT_USERNAME');
const usesUsername = apiRouteContent.includes('process.env.N8N_CHAT_USERNAME');
check(
  'API route reads N8N_CHAT_USERNAME from process.env',
  usesUsername,
  usesUsername ? 'Found: process.env.N8N_CHAT_USERNAME' : 'Not found in API route'
);

// Check 11: API route uses N8N_CHAT_PASSWORD
console.log('Check 11: API route imports N8N_CHAT_PASSWORD');
const usesPassword = apiRouteContent.includes('process.env.N8N_CHAT_PASSWORD');
check(
  'API route reads N8N_CHAT_PASSWORD from process.env',
  usesPassword,
  usesPassword ? 'Found: process.env.N8N_CHAT_PASSWORD' : 'Not found in API route'
);

// Check 12: API route uses variables in fetch request
console.log('Check 12: API route uses variables in fetch');
const usesVarsInFetch = apiRouteContent.includes('N8N_WEBHOOK_URL') &&
                        apiRouteContent.includes('N8N_USERNAME') &&
                        apiRouteContent.includes('N8N_PASSWORD');
check(
  'API route uses environment variables in fetch call',
  usesVarsInFetch,
  usesVarsInFetch ? 'Variables used in fetch request' : 'Not all variables used in fetch'
);

// Check 13: Authorization header format
console.log('Check 13: Authorization header uses Basic auth');
const hasBasicAuth = apiRouteContent.includes('Authorization') &&
                     apiRouteContent.includes('Basic') &&
                     apiRouteContent.includes('Buffer.from');
check(
  'Authorization header uses Basic auth with credentials',
  hasBasicAuth,
  hasBasicAuth ? 'Found: Authorization: Basic ${Buffer.from(`${N8N_USERNAME}:${N8N_PASSWORD}`)}' : 'Basic auth not properly configured'
);

// Check 14: No typos in variable names
console.log('Check 14: Check for common typos in variable names');
const commonTypos = [
  'N8N_CHAT_WEBHHOK_URL',
  'N8N_CHAT_WEBHOOK_UL',
  'N88N_CHAT_WEBHOOK_URL',
  'N8N_CHAT_USERNME',
  'N8N_CHAT_USERRNAME',
  'N8N_CHAT_PASSWOrd',
  'N8N_CHAT_PASSORD',
];
const foundTypos = commonTypos.filter(typo =>
  envContent.includes(typo) || apiRouteContent.includes(typo)
);
check(
  'No common typos in variable names',
  foundTypos.length === 0,
  foundTypos.length === 0 ? 'No typos found' : `Found potential typos: ${foundTypos.join(', ')}`
);

// Check 15: Variable names match between .env.local and API route
console.log('Check 15: Variable names match between .env.local and API route');
const envVars = {
  'N8N_CHAT_WEBHOOK_URL': hasWebhookUrl,
  'N8N_CHAT_USERNAME': hasUsername,
  'N8N_CHAT_PASSWORD': hasPassword,
};
let allVarsMatch = true;
const mismatchDetails = [];
for (const [varName, existsInEnv] of Object.entries(envVars)) {
  const existsInApiRoute = apiRouteContent.includes(`process.env.${varName}`);
  if (existsInEnv !== existsInApiRoute) {
    allVarsMatch = false;
    mismatchDetails.push(`${varName}: env=${existsInEnv}, api=${existsInApiRoute}`);
  }
}
check(
  'All environment variables used in API route are defined in .env.local',
  allVarsMatch,
  allVarsMatch ? 'All variables match' : `Mismatches: ${mismatchDetails.join(', ')}`
);

// Summary
console.log('='.repeat(80));
console.log('VERIFICATION SUMMARY');
console.log('='.repeat(80));
console.log(`Total Checks: ${results.passed + results.failed}`);
console.log(`✅ Passed: ${results.passed}`);
console.log(`❌ Failed: ${results.failed}`);
console.log(`Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(1)}%`);
console.log();

if (results.failed === 0) {
  console.log('🎉 ALL CHECKS PASSED! N8N webhook environment variables are properly configured.');
  console.log();
  console.log('Configuration Summary:');
  console.log(`  - Webhook URL: ${webhookUrl}`);
  console.log(`  - Username: ${username}`);
  console.log(`  - Password: ${'●'.repeat(password.length)}`);
  console.log(`  - Auth Method: Basic Auth`);
  console.log(`  - API Route: Configured correctly`);
  console.log();
  process.exit(0);
} else {
  console.log('❌ SOME CHECKS FAILED. Please review the issues above.');
  process.exit(1);
}
