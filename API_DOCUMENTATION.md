# API Documentation

This document describes all API endpoints available in the Riverview Assets Recovery application.

## Base URL

```
Production: https://your-domain.com/api
Development: http://localhost:3000/api
```

## Authentication

Currently, public endpoints do not require authentication. Future versions may implement API keys for webhook endpoints.

---

## Endpoints

### 1. Contact Form Submission

Submit an employer contact form or individual contact form.

#### Endpoint

```
POST /api/employer/contact
```

#### Request Headers

```http
Content-Type: application/json
```

#### Request Body (Employer Format)

```json
{
  "company_name": "Acme Corporation",
  "contact_name": "John Doe",
  "email": "john.doe@acme.com",
  "phone": "(555) 123-4567",
  "requirements": "We need help recovering surplus funds from multiple states."
}
```

#### Request Body (Individual Format)

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "555-987-6543",
  "estimatedAmount": "50000",
  "message": "I have unclaimed funds from a previous property."
}
```

#### Field Validation

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `company_name` | string | Employer only | Max 255 chars | Company name |
| `contact_name` | string | Employer only | Max 255 chars | Contact person name |
| `name` | string | Individual only | Max 255 chars | Person's name |
| `email` | string | Yes | Email format | Valid email address |
| `phone` | string | No | Phone format | Optional phone number |
| `requirements` | string | Employer only | Max 10,000 chars | Project requirements |
| `estimatedAmount` | string | Individual only | - | Estimated fund amount |
| `message` | string | Individual only | Max 10,000 chars | Message details |

#### Response (Success - 200 OK)

```json
{
  "success": true,
  "message": "Thank you! Your submission has been received successfully.",
  "data": {
    "id": 123,
    "company_name": "Acme Corporation",
    "contact_name": "John Doe",
    "email": "john.doe@acme.com",
    "phone": "(555) 123-4567",
    "status": "pending",
    "submitted_at": "2026-02-05T12:00:00.000Z"
  }
}
```

#### Response (Validation Error - 400 Bad Request)

```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "email": "Please provide a valid email address",
    "company_name": "Company name is required"
  }
}
```

#### Response (Server Error - 500 Internal Server Error)

```json
{
  "success": false,
  "error": "Failed to process submission. Please try again later.",
  "details": "Database connection timeout"
}
```

#### Example Usage

```bash
curl -X POST http://localhost:3000/api/employer/contact \
  -H "Content-Type: application/json" \
  -d '{
    "company_name": "Acme Corp",
    "contact_name": "John Doe",
    "email": "john@acme.com",
    "phone": "555-123-4567",
    "requirements": "Need help with surplus funds recovery"
  }'
```

---

### 2. Chat API with N8N Integration

Send messages to the chat widget and receive AI responses via N8N webhook.

#### Endpoint

```
POST /api/chat
```

#### Request Headers

```http
Content-Type: application/json
```

#### Request Body

```json
{
  "message": "Hello, I need help recovering surplus funds",
  "sessionId": "session_abc123",
  "visitorName": "John Doe",
  "visitorEmail": "john@example.com"
}
```

#### Field Validation

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `message` | string | Yes | User's message text |
| `sessionId` | string | No | Session identifier (auto-generated if not provided) |
| `visitorName` | string | No | Visitor's name |
| `visitorEmail` | string | No | Visitor's email address |

#### Response (Success - 200 OK)

```json
{
  "success": true,
  "message": "Hello! I'd be happy to help you with surplus funds recovery. How can I assist you today?",
  "sessionId": "session_abc123",
  "timestamp": "2026-02-05T12:00:00.000Z"
}
```

#### Response (Webhook Error - 200 OK, with fallback message)

```json
{
  "success": true,
  "message": "I apologize, but I'm having trouble connecting right now. Please try again later or contact us directly.",
  "sessionId": "session_abc123",
  "timestamp": "2026-02-05T12:00:00.000Z"
}
```

#### Response (Validation Error - 400 Bad Request)

```json
{
  "success": false,
  "error": "Message is required",
  "details": null
}
```

#### Response (Server Error - 500 Internal Server Error)

```json
{
  "success": false,
  "error": "Failed to process chat message",
  "details": "Database connection failed"
}
```

#### Streaming Response (JSONL Format)

The N8N webhook can return streaming responses using JSONL (JSON Lines):

```
{"message": "Hello"}
{"message": " there"}
{"message": "!"}
```

The API will parse and concatenate these into a single response.

#### Example Usage

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "I need help recovering surplus funds",
    "sessionId": "session_123",
    "visitorName": "John Doe",
    "visitorEmail": "john@example.com"
  }'
```

#### Error Handling

- **Timeout**: 30 second timeout for N8N webhook
- **Retry**: Automatic webhook retry on failure
- **Fallback**: Returns user-friendly error message if webhook fails
- **Storage**: Messages are stored even if webhook fails

---

### 3. Geolocation API

Get user's location based on IP address (used for state detection).

#### Endpoint

```
GET /api/geolocation
```

#### Query Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `ip` | string | No | IP address (auto-detected if not provided) |

#### Response (Success - 200 OK)

```json
{
  "success": true,
  "data": {
    "ip": "192.168.1.1",
    "city": "Miami",
    "region": "Florida",
    "regionCode": "FL",
    "country": "US",
    "latitude": 25.7617,
    "longitude": -80.1918
  }
}
```

#### Response (Error - 500 Internal Server Error)

```json
{
  "success": false,
  "error": "Failed to detect location",
  "data": null
}
```

#### Example Usage

```bash
curl http://localhost:3000/api/geolocation

# Or with specific IP
curl "http://localhost:3000/api/geolocation?ip=8.8.8.8"
```

---

## Database Operations

All API endpoints automatically interact with the database:

### Contact Submission Flow

1. Receive request
2. Validate input
3. Insert into `contact_submissions` table
4. Return success with database ID

### Chat Message Flow

1. Receive message
2. Create or retrieve session from `chat_sessions` table
3. Insert user message into `chat_messages` table
4. Forward to N8N webhook
5. Insert bot response into `chat_messages` table
6. Return response to frontend

---

## Error Response Format

All error responses follow this consistent format:

```json
{
  "success": false,
  "error": "Human-readable error message",
  "details": {
    "field": "Specific error details"
  }
}
```

### Common HTTP Status Codes

| Status | Description |
|--------|-------------|
| 200 OK | Request successful |
| 400 Bad Request | Validation error or invalid input |
| 404 Not Found | Endpoint not found |
| 500 Internal Server Error | Server error or database failure |
| 503 Service Unavailable | Temporary service outage |

---

## Rate Limiting

Currently, no rate limiting is implemented. Future versions may include:

- 10 contact submissions per hour per IP
- 100 chat messages per hour per session
- 1000 geolocation requests per day per IP

---

## CORS Configuration

API endpoints accept requests from any origin during development. For production, configure allowed origins:

```typescript
// next.config.mjs
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://your-domain.com' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
        ],
      },
    ];
  },
};
```

---

## Webhook Configuration (N8N)

### Setting Up N8N Webhook

1. Create N8N workflow at [n8n.io](https://n8n.io)
2. Add **Webhook** trigger node
3. Configure:
   - **Method**: POST
   - **Path**: `/chat`
   - **Response Mode**: Last Node
4. Add AI/chatbot nodes
5. Set webhook URL in environment:
   ```bash
   NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/xxx/chat
   ```

### Webhook Request Format

The chat API sends this payload to N8N:

```json
{
  "message": "User message here",
  "session_id": "unique-session-identifier",
  "visitor_name": "Optional Name",
  "visitor_email": "optional@email.com",
  "timestamp": "2026-02-05T12:00:00Z"
}
```

### Webhook Response Format

N8N should respond with:

**Simple JSON:**
```json
{
  "message": "AI response here"
}
```

**JSONL (Streaming):**
```
{"message": "Hello"}
{"message": " there"}
{"message": "!"}
```

The API will concatenate JSONL responses into: "Hello there!"

---

## Testing APIs

### Using cURL

```bash
# Test contact submission
curl -X POST http://localhost:3000/api/employer/contact \
  -H "Content-Type: application/json" \
  -d '{
    "company_name": "Test Company",
    "contact_name": "Test User",
    "email": "test@example.com",
    "requirements": "Test message"
  }'

# Test chat
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello",
    "sessionId": "test-session"
  }'

# Test geolocation
curl http://localhost:3000/api/geolocation
```

### Using Browser DevTools

```javascript
// Contact submission
fetch('/api/employer/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    company_name: 'Test Company',
    contact_name: 'Test User',
    email: 'test@example.com',
    requirements: 'Test'
  })
}).then(r => r.json()).then(console.log);

// Chat
fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'Hello',
    sessionId: 'test'
  })
}).then(r => r.json()).then(console.log);
```

---

## Security Considerations

1. **Input Validation**: All inputs are validated before processing
2. **SQL Injection**: Parameterized queries prevent injection
3. **Email Validation**: Regex validation for email formats
4. **Rate Limiting**: Implement in production for abuse prevention
5. **HTTPS**: Use HTTPS in production for all API calls
6. **CORS**: Configure allowed origins properly

---

## Future Enhancements

Potential API improvements:

- **Authentication**: API key authentication for webhooks
- **Rate Limiting**: Per-IP and per-session limits
- **Pagination**: For retrieving submission history
- **WebSocket**: Real-time chat updates
- **Webhook Signatures**: HMAC verification for N8N requests
- **Batch Operations**: Bulk submission processing
- **Analytics Endpoints**: Usage statistics and metrics
