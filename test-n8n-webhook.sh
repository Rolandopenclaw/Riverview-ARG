#!/bin/bash

# Feature #29: Test N8N webhook connection with curl
# This script tests the N8N webhook endpoint to verify connectivity
# and understand the expected request/response format

echo "=========================================="
echo "Feature #29: N8N Webhook Connection Test"
echo "=========================================="
echo ""

# Load N8N configuration from .env.local
N8N_WEBHOOK_URL="https://n8n.lowcodedesigners.com/webhook/e7144e3f-79ad-4b18-93d4-7d5a8d49ba28/chat"
N8N_USERNAME="riverview_chat_bot"
N8N_PASSWORD="testingcredentialsecurity2026"

echo "✅ Configuration loaded"
echo "📍 Webhook URL: $N8N_WEBHOOK_URL"
echo ""

# Create Basic Auth header
AUTH_HEADER=$(echo -n "${N8N_USERNAME}:${N8N_PASSWORD}" | base64)

# Test 1: Simple test message
echo "=========================================="
echo "Test 1: Simple test message"
echo "=========================================="
echo ""

echo "📤 Sending test payload..."
echo '{
  "message": "test",
  "session_id": "test123",
  "timestamp": "2024-01-01T00:00:00Z"
}'
echo ""

RESPONSE1=$(curl -s -w "\nHTTP_STATUS:%{http_code}" -X POST "$N8N_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic ${AUTH_HEADER}" \
  -d '{
    "message": "test",
    "session_id": "test123",
    "timestamp": "2024-01-01T00:00:00Z"
  }')

HTTP_STATUS=$(echo "$RESPONSE1" | grep -o 'HTTP_STATUS:[0-9]*' | cut -d: -f2)
RESPONSE_BODY=$(echo "$RESPONSE1" | sed 's/HTTP_STATUS:[0-9]*$//')

echo "📥 Response Status: $HTTP_STATUS"
echo "📥 Response Body:"
echo "$RESPONSE_BODY"
if command -v jq &> /dev/null; then
    echo "$RESPONSE_BODY" | jq .
fi
echo ""

if [ "$HTTP_STATUS" = "200" ]; then
    echo "✅ Test 1 PASSED: Webhook returned 200 OK"
else
    echo "❌ Test 1 FAILED: Webhook returned $HTTP_STATUS"
fi
echo ""

# Test 2: Message with visitor information
echo "=========================================="
echo "Test 2: Message with visitor information"
echo "=========================================="
echo ""

TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
echo "📤 Sending test payload with visitor info..."
echo '{
  "message": "Hello, I need help recovering surplus funds",
  "session_id": "test_session_456",
  "visitor_name": "Test User",
  "visitor_email": "test@example.com",
  "timestamp": "'"$TIMESTAMP"'"
}'
echo ""

RESPONSE2=$(curl -s -w "\nHTTP_STATUS:%{http_code}" -X POST "$N8N_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic ${AUTH_HEADER}" \
  -d "{
    \"message\": \"Hello, I need help recovering surplus funds\",
    \"session_id\": \"test_session_456\",
    \"visitor_name\": \"Test User\",
    \"visitor_email\": \"test@example.com\",
    \"timestamp\": \"$TIMESTAMP\"
  }")

HTTP_STATUS2=$(echo "$RESPONSE2" | grep -o 'HTTP_STATUS:[0-9]*' | cut -d: -f2)
RESPONSE_BODY2=$(echo "$RESPONSE2" | sed 's/HTTP_STATUS:[0-9]*$//')

echo "📥 Response Status: $HTTP_STATUS2"
echo "📥 Response Body:"
echo "$RESPONSE_BODY2"
if command -v jq &> /dev/null; then
    echo "$RESPONSE_BODY2" | jq .
fi
echo ""

if [ "$HTTP_STATUS2" = "200" ]; then
    echo "✅ Test 2 PASSED: Webhook with visitor info returned 200 OK"
else
    echo "❌ Test 2 FAILED: Webhook returned $HTTP_STATUS2"
fi
echo ""

# Test 3: Test without authentication
echo "=========================================="
echo "Test 3: Request without authentication"
echo "=========================================="
echo ""

echo "📤 Sending test payload WITHOUT auth headers..."
echo ""

RESPONSE3=$(curl -s -w "\nHTTP_STATUS:%{http_code}" -X POST "$N8N_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "test without auth",
    "session_id": "test789",
    "timestamp": "2024-01-01T00:00:00Z"
  }')

HTTP_STATUS3=$(echo "$RESPONSE3" | grep -o 'HTTP_STATUS:[0-9]*' | cut -d: -f2)
RESPONSE_BODY3=$(echo "$RESPONSE3" | sed 's/HTTP_STATUS:[0-9]*$//')

echo "📥 Response Status: $HTTP_STATUS3"
echo "📥 Response Body:"
echo "$RESPONSE_BODY3"
if command -v jq &> /dev/null; then
    echo "$RESPONSE_BODY3" | jq .
fi
echo ""

if [ "$HTTP_STATUS3" = "401" ] || [ "$HTTP_STATUS3" = "403" ]; then
    echo "✅ Test 3 PASSED: Webhook correctly requires authentication"
else
    echo "⚠️  Test 3 WARNING: Webhook returned $HTTP_STATUS3 (expected 401 or 403)"
fi
echo ""

# Summary
echo "=========================================="
echo "Test Summary"
echo "=========================================="
echo ""
echo "Webhook URL: $N8N_WEBHOOK_URL"
echo "Authentication: Basic (username: $N8N_USERNAME)"
echo ""
echo "Expected Request Format:"
echo '{'
echo '  "message": "string",'
echo '  "session_id": "string",'
echo '  "visitor_name": "string (optional)",'
echo '  "visitor_email": "string (optional)",'
echo '  "timestamp": "ISO 8601 date string"'
echo '}'
echo ""
echo "Response Format: JSON or JSONL (JSON Lines)"
echo ""

echo "✅ Feature #29 Test Complete"
echo ""
