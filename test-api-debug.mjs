#!/usr/bin/env node

/**
 * Feature #30: Debug Chatbot API Route
 * Test script to capture detailed logs from the chat API
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';

// Test configuration
const API_URL = 'http://localhost:3000/api/chat/';
const TEST_SESSION_ID = `debug_test_${Date.now()}_xyz`;

console.log('==========================================');
console.log('Feature #30: Chat API Debug Test');
console.log('==========================================');
console.log('');
console.log('Testing API endpoint:', API_URL);
console.log('Session ID:', TEST_SESSION_ID);
console.log('');

// Test 1: Simple message
console.log('Test 1: Simple message');
console.log('----------------------------------------');

const testPayload1 = {
  message: 'Hello, I need help with surplus funds recovery',
  sessionId: TEST_SESSION_ID,
  visitorName: 'Debug User',
  visitorEmail: 'debug@example.com'
};

console.log('Request payload:', JSON.stringify(testPayload1, null, 2));
console.log('');

try {
  const response1 = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(testPayload1),
  });

  const responseText1 = await response1.text();
  const response1Json = JSON.parse(responseText1);

  console.log('Response status:', response1.status);
  console.log('Response body:', JSON.stringify(response1Json, null, 2));
  console.log('');

  if (response1Json.success) {
    console.log('✅ API call successful');
    console.log('Bot message:', response1Json.message);
  } else {
    console.log('❌ API call failed');
    console.log('Error:', response1Json.error);
    if (response1Json.details) {
      console.log('Details:', response1Json.details);
    }
  }
} catch (error) {
  console.error('❌ Request failed:', error.message);
}

console.log('');
console.log('==========================================');
console.log('Note: Check server console for detailed logs');
console.log('Look for [Chat API] log messages');
console.log('==========================================');
