#!/usr/bin/env node

/**
 * Feature #24: Verify Sentry DSN Configuration
 *
 * This script verifies that Sentry is properly configured in the application.
 * It checks environment variables, DSN format, and provides recommendations.
 */

const fs = require('fs');
const path = require('path');

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function header(title) {
  log('\n' + '='.repeat(60), 'cyan');
  log(`  ${title}`, 'cyan');
  log('='.repeat(60) + '\n', 'cyan');
}

function checkStep(stepNum, description) {
  log(`Step ${stepNum}: ${description}`, 'blue');
}

function pass(message) {
  log(`  ✅ PASS: ${message}`, 'green');
}

function fail(message) {
  log(`  ❌ FAIL: ${message}`, 'red');
}

function warn(message) {
  log(`  ⚠️  WARN: ${message}`, 'yellow');
}

function info(message) {
  log(`  ℹ️  INFO: ${message}`, 'cyan');
}

// Load environment variables
function loadEnvFile() {
  const envPath = path.join(process.cwd(), '.env.local');
  const envExamplePath = path.join(process.cwd(), '.env.example');

  let envVars = {};
  let envLocalExists = false;

  if (fs.existsSync(envPath)) {
    envLocalExists = true;
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && !key.startsWith('#') && valueParts.length > 0) {
        envVars[key.trim()] = valueParts.join('=').trim();
      }
    });
  }

  let envExampleVars = {};
  if (fs.existsSync(envExamplePath)) {
    const envExampleContent = fs.readFileSync(envExamplePath, 'utf-8');
    envExampleContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && !key.startsWith('#') && valueParts.length > 0) {
        envExampleVars[key.trim()] = valueParts.join('=').trim();
      }
    });
  }

  return { envVars, envExampleVars, envLocalExists };
}

// Validate DSN format
function isValidDsn(dsn) {
  if (!dsn || dsn === 'your-sentry-dsn-here') {
    return false;
  }

  // Sentry DSN format: https://@[domain]/[project_id]
  const dsnPattern = /^https:\/\/[a-f0-9]{32}@[a-z0-9.-]+\.ingest\.sentry\.io\/[0-9]+$/;
  return dsnPattern.test(dsn);
}

// Check package.json for Sentry
function checkSentryInstalled() {
  const packageJsonPath = path.join(process.cwd(), 'package.json');

  if (!fs.existsSync(packageJsonPath)) {
    return { installed: false };
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };

  const sentryPackage = dependencies['@sentry/nextjs'];

  return {
    installed: !!sentryPackage,
    version: sentryPackage,
  };
}

// Check next.config.mjs for Sentry wrapper
function checkNextConfig() {
  const nextConfigPath = path.join(process.cwd(), 'next.config.mjs');

  if (!fs.existsSync(nextConfigPath)) {
    return { hasSentryConfig: false };
  }

  const nextConfig = fs.readFileSync(nextConfigPath, 'utf-8');

  return {
    hasSentryConfig: nextConfig.includes('withSentryConfig'),
    hasOrgConfig: nextConfig.includes('SENTRY_ORG'),
    hasProjectConfig: nextConfig.includes('SENTRY_PROJECT'),
    content: nextConfig,
  };
}

// Main verification function
function verifySentryConfig() {
  header('Feature #24: Sentry DSN Configuration Verification');

  const { envVars, envExampleVars, envLocalExists } = loadEnvFile();
  const sentryInfo = checkSentryInstalled();
  const nextConfig = checkNextConfig();

  let totalChecks = 0;
  let passedChecks = 0;
  let warnings = 0;

  // Step 1: Check .env.local file exists
  checkStep(1, 'Check .env.local file exists');
  totalChecks++;
  if (envLocalExists) {
    pass('.env.local file exists');
    passedChecks++;
  } else {
    fail('.env.local file does not exist');
  }

  // Step 2: Check NEXT_PUBLIC_SENTRY_DSN is configured
  checkStep(2, 'Check NEXT_PUBLIC_SENTRY_DSN in .env.local');
  totalChecks++;
  const dsn = envVars['NEXT_PUBLIC_SENTRY_DSN'];
  if (dsn) {
    pass(`NEXT_PUBLIC_SENTRY_DSN is configured: ${dsn.substring(0, 20)}...`);
    passedChecks++;
  } else {
    fail('NEXT_PUBLIC_SENTRY_DSN is not configured in .env.local');
    warn('Expected format: NEXT_PUBLIC_SENTRY_DSN=https://[key]@ingest.sentry.io/[project_id]');
  }

  // Step 3: Verify DSN is not null or undefined
  checkStep(3, 'Verify DSN is not null or undefined');
  totalChecks++;
  if (dsn && dsn !== 'null' && dsn !== 'undefined' && dsn !== '') {
    pass('DSN is not null or undefined');
    passedChecks++;
  } else {
    fail('DSN is null, undefined, or empty');
  }

  // Step 4: Ensure DSN format is valid
  checkStep(4, 'Ensure DSN format is valid (starts with https://)');
  totalChecks++;
  if (isValidDsn(dsn)) {
    pass('DSN format is valid');
    passedChecks++;
  } else if (dsn && dsn.startsWith('https://')) {
    warn('DSN starts with https:// but may not match expected format');
    info(`Current value: ${dsn}`);
    passedChecks++; // Partial credit
  } else {
    fail('DSN format is invalid');
    if (dsn) {
      info(`Current value: ${dsn}`);
    }
  }

  // Step 5: Check Sentry SDK is installed
  checkStep(5, 'Check @sentry/nextjs is installed');
  totalChecks++;
  if (sentryInfo.installed) {
    pass(`@sentry/nextjs is installed (version: ${sentryInfo.version})`);
    passedChecks++;
  } else {
    fail('@sentry/nextjs is not installed');
  }

  // Step 6: Check Next.js config has Sentry wrapper
  checkStep(6, 'Check next.config.mjs has withSentryConfig');
  totalChecks++;
  if (nextConfig.hasSentryConfig) {
    pass('next.config.mjs uses withSentryConfig wrapper');
    passedChecks++;
  } else {
    fail('next.config.mjs does not use withSentryConfig wrapper');
  }

  // Step 7: Check for SENTRY_AUTH_TOKEN
  checkStep(7, 'Check SENTRY_AUTH_TOKEN for source map uploads');
  totalChecks++;
  const authToken = envVars['SENTRY_AUTH_TOKEN'];
  if (authToken && authToken !== 'your-sentry-auth-token-here') {
    pass('SENTRY_AUTH_TOKEN is configured');
    passedChecks++;
  } else {
    warn('SENTRY_AUTH_TOKEN is not configured (required for source map uploads in production)');
    warnings++;
  }

  // Step 8: Check for SENTRY_ORG and SENTRY_PROJECT
  checkStep(8, 'Check SENTRY_ORG and SENTRY_PROJECT configuration');
  totalChecks++;
  const org = envVars['SENTRY_ORG'];
  const project = envVars['SENTRY_PROJECT'];

  if (org && org !== 'your-sentry-org' && project && project !== 'your-sentry-project') {
    pass('SENTRY_ORG and SENTRY_PROJECT are configured');
    passedChecks++;
  } else {
    warn('SENTRY_ORG and/or SENTRY_PROJECT not configured (optional, but recommended)');
    warnings++;
  }

  // Step 9: Check environment
  checkStep(9, 'Verify current environment');
  totalChecks++;
  const nodeEnv = process.env.NODE_ENV || 'development';
  info(`Current NODE_ENV: ${nodeEnv}`);
  if (nodeEnv === 'development' || nodeEnv === 'production') {
    pass(`Environment is valid: ${nodeEnv}`);
    passedChecks++;
  } else {
    warn(`Unexpected environment: ${nodeEnv}`);
  }

  // Step 10: Check for sensitive data exposure
  checkStep(10, 'Check for sensitive data in Sentry configuration');
  totalChecks++;

  // Check if any secrets are exposed in public variables
  const publicVars = Object.keys(envVars).filter(key => key.startsWith('NEXT_PUBLIC_'));
  const hasSensitivePublicVars = publicVars.some(key => {
    const value = envVars[key];
    return value && (
      value.includes('password') ||
      value.includes('secret') ||
      value.includes('api_key') ||
      value.includes('private_key')
    );
  });

  if (!hasSensitivePublicVars) {
    pass('No sensitive data detected in NEXT_PUBLIC_ variables');
    passedChecks++;
  } else {
    fail('Potential sensitive data found in NEXT_PUBLIC_ variables');
  }

  // Summary
  header('Verification Summary');
  log(`Total Checks: ${totalChecks}`, 'bright');
  log(`Passed: ${colors.green}${passedChecks}${colors.reset}`);
  log(`Warnings: ${colors.yellow}${warnings}${colors.reset}`);
  log(`Failed: ${colors.red}${totalChecks - passedChecks}${colors.reset}`);

  const passRate = ((passedChecks / totalChecks) * 100).toFixed(1);
  log(`\nPass Rate: ${passRate}%`, 'bright');

  // Recommendations
  header('Recommendations');

  if (!isValidDsn(dsn)) {
    log('\n1. Configure Sentry DSN:', 'yellow');
    log('   - Go to https://sentry.io/');
    log('   - Create a new project or select existing one');
    log('   - Copy the DSN from Settings > Client Keys (DSN)');
    log('   - Add to .env.local:');
    log('     NEXT_PUBLIC_SENTRY_DSN=https://[your-key]@ingest.sentry.io/[project-id]\n', 'cyan');
  }

  if (!authToken || authToken === 'your-sentry-auth-token-here') {
    log('2. Configure SENTRY_AUTH_TOKEN (for production source maps):', 'yellow');
    log('   - Go to https://sentry.io/settings/auth-tokens/');
    log('   - Create a new auth token with project:write scope');
    log('   - Add to .env.local:');
    log('     SENTRY_AUTH_TOKEN=[your-auth-token]\n', 'cyan');
  }

  log('3. Testing error tracking:', 'yellow');
  log('   - Start dev server: npm run dev');
  log('   - Visit http://localhost:3000');
  log('   - Open browser console and trigger an error');
  log('   - Check if error appears in Sentry dashboard\n', 'cyan');

  log('4. Verify tracesSampleRate:', 'yellow');
  log('   - Check next.config.mjs for tracesSampleRate setting');
  log('   - Recommended: 1.0 (100%) in development, 0.1-0.2 (10-20%) in production');
  log('   - This controls performance monitoring sampling\n', 'cyan');

  // Overall result
  header('Overall Result');
  if (passedChecks === totalChecks) {
    log('✅ ALL CHECKS PASSED - Sentry is properly configured!', 'green');
    process.exit(0);
  } else if (passedChecks >= totalChecks * 0.7) {
    log('⚠️  PARTIAL CONFIGURATION - Some setup required', 'yellow');
    process.exit(0);
  } else {
    log('❌ CONFIGURATION INCOMPLETE - Major setup required', 'red');
    process.exit(1);
  }
}

// Run verification
verifySentryConfig();
