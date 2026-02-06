/**
 * Test Script for Contact Form API Endpoint
 *
 * Feature #4: Create Contact Form API Endpoint
 *
 * This script tests all aspects of the /api/employer/contact endpoint:
 * - Valid submissions
 * - Validation errors
 * - Invalid data formats
 * - Database integration
 */

const API_URL = 'http://localhost:3002/api/employer/contact';

interface TestResult {
  name: string;
  passed: boolean;
  message: string;
  response?: any;
  error?: any;
}

const results: TestResult[] = [];
let testIdCounter = 1;

/**
 * Generate a unique test ID for tracking submissions
 */
function generateTestId(): string {
  return `TEST_${Date.now()}_${testIdCounter++}`;
}

/**
 * Test a valid submission
 */
async function testValidSubmission(): Promise<TestResult> {
  const testId = generateTestId();

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company_name: `Test Company ${testId}`,
        contact_name: 'John Doe',
        email: `test_${testId}@example.com`,
        phone: '(555) 123-4567',
        requirements: 'We need surplus fund recovery services for our business. Please contact us to discuss details.',
      }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      return {
        name: 'Valid submission',
        passed: true,
        message: 'Successfully submitted valid contact form',
        response: data,
      };
    } else {
      return {
        name: 'Valid submission',
        passed: false,
        message: `Failed with status ${response.status}: ${data.error || 'Unknown error'}`,
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Valid submission',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test missing company name
 */
async function testMissingCompanyName(): Promise<TestResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contact_name: 'John Doe',
        email: 'test@example.com',
        requirements: 'We need surplus fund recovery services.',
      }),
    });

    const data = await response.json();

    if (!response.ok && !data.success && data.details?.company_name) {
      return {
        name: 'Missing company name',
        passed: true,
        message: 'Correctly rejected missing company name',
        response: data,
      };
    } else {
      return {
        name: 'Missing company name',
        passed: false,
        message: 'Should have rejected missing company name',
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Missing company name',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test invalid email format
 */
async function testInvalidEmail(): Promise<TestResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company_name: 'Test Company',
        contact_name: 'John Doe',
        email: 'invalid-email',
        requirements: 'We need surplus fund recovery services.',
      }),
    });

    const data = await response.json();

    if (!response.ok && !data.success && data.details?.email) {
      return {
        name: 'Invalid email format',
        passed: true,
        message: 'Correctly rejected invalid email',
        response: data,
      };
    } else {
      return {
        name: 'Invalid email format',
        passed: false,
        message: 'Should have rejected invalid email',
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Invalid email format',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test invalid phone format
 */
async function testInvalidPhone(): Promise<TestResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company_name: 'Test Company',
        contact_name: 'John Doe',
        email: 'test@example.com',
        phone: 'abc',
        requirements: 'We need surplus fund recovery services.',
      }),
    });

    const data = await response.json();

    if (!response.ok && !data.success && data.details?.phone) {
      return {
        name: 'Invalid phone format',
        passed: true,
        message: 'Correctly rejected invalid phone',
        response: data,
      };
    } else {
      return {
        name: 'Invalid phone format',
        passed: false,
        message: 'Should have rejected invalid phone',
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Invalid phone format',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test requirements too short
 */
async function testRequirementsTooShort(): Promise<TestResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company_name: 'Test Company',
        contact_name: 'John Doe',
        email: 'test@example.com',
        requirements: 'Short',
      }),
    });

    const data = await response.json();

    if (!response.ok && !data.success && data.details?.requirements) {
      return {
        name: 'Requirements too short',
        passed: true,
        message: 'Correctly rejected short requirements',
        response: data,
      };
    } else {
      return {
        name: 'Requirements too short',
        passed: false,
        message: 'Should have rejected short requirements',
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Requirements too short',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test submission without phone (optional field)
 */
async function testSubmissionWithoutPhone(): Promise<TestResult> {
  const testId = generateTestId();

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company_name: `Test Company ${testId}`,
        contact_name: 'Jane Doe',
        email: `test_${testId}@example.com`,
        requirements: 'We need surplus fund recovery services for our business. This is a detailed description.',
      }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      return {
        name: 'Submission without phone',
        passed: true,
        message: 'Successfully submitted without phone (optional field)',
        response: data,
      };
    } else {
      return {
        name: 'Submission without phone',
        passed: false,
        message: `Failed with status ${response.status}: ${data.error || 'Unknown error'}`,
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Submission without phone',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test GET method (should return 405 Method Not Allowed)
 */
async function testGetMethodNotAllowed(): Promise<TestResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
    });

    const data = await response.json();

    if (response.status === 405 && !data.success) {
      return {
        name: 'GET method not allowed',
        passed: true,
        message: 'Correctly rejected GET request',
        response: data,
      };
    } else {
      return {
        name: 'GET method not allowed',
        passed: false,
        message: 'Should have rejected GET request with 405',
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'GET method not allowed',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Test invalid JSON
 */
async function testInvalidJson(): Promise<TestResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: 'invalid json{{{',
    });

    const data = await response.json();

    if (response.status === 400 && !data.success) {
      return {
        name: 'Invalid JSON',
        passed: true,
        message: 'Correctly rejected invalid JSON',
        response: data,
      };
    } else {
      return {
        name: 'Invalid JSON',
        passed: false,
        message: 'Should have rejected invalid JSON with 400',
        response: data,
      };
    }
  } catch (error) {
    return {
      name: 'Invalid JSON',
      passed: false,
      message: 'Request failed',
      error,
    };
  }
}

/**
 * Run all tests
 */
async function runAllTests(): Promise<void> {
  console.log('========================================');
  console.log('Contact Form API Test Suite');
  console.log('========================================\n');

  const tests = [
    testValidSubmission,
    testMissingCompanyName,
    testInvalidEmail,
    testInvalidPhone,
    testRequirementsTooShort,
    testSubmissionWithoutPhone,
    testGetMethodNotAllowed,
    testInvalidJson,
  ];

  for (const test of tests) {
    console.log(`Running: ${test.name}...`);
    const result = await test();
    results.push(result);

    const status = result.passed ? '✅ PASS' : '❌ FAIL';
    console.log(`${status} - ${result.message}`);

    if (result.error) {
      console.error('  Error:', result.error);
    }

    console.log('');
  }

  // Print summary
  console.log('========================================');
  console.log('Test Summary');
  console.log('========================================');

  const passed = results.filter(r => r.passed).length;
  const total = results.length;
  const percentage = ((passed / total) * 100).toFixed(1);

  console.log(`Passed: ${passed}/${total} (${percentage}%)`);
  console.log(`Failed: ${total - passed}/${total}`);

  if (passed === total) {
    console.log('\n✅ All tests passed!');
  } else {
    console.log('\n❌ Some tests failed');
    results
      .filter(r => !r.passed)
      .forEach(r => {
        console.log(`  - ${r.name}: ${r.message}`);
      });
  }

  console.log('========================================\n');

  // Exit with appropriate code
  process.exit(passed === total ? 0 : 1);
}

// Run tests
runAllTests().catch(error => {
  console.error('Fatal error running tests:', error);
  process.exit(1);
});
