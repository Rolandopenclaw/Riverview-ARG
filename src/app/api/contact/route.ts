/**
 * Contact Form API Endpoint
 *
 * POST /api/contact
 *
 * This endpoint receives contact form submissions from individuals
 * seeking surplus recovery services, validates data, stores it
 * in the PostgreSQL database, and returns appropriate responses.
 */

import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

/**
 * Validation regex for email addresses
 */
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

/**
 * Validation regex for US phone numbers (optional)
 * Accepts formats: (555) 123-4567, 555-123-4567, 555.123.4567, 5551234567
 */
const PHONE_REGEX = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

/**
 * Type definition for individual contact form submission
 */
interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  estimatedAmount?: string | null;
  message: string;
}

/**
 * Type definition for API error response
 */
interface ErrorResponse {
  success: false;
  error: string;
  details?: Record<string, string>;
}

/**
 * Type definition for API success response
 */
interface SuccessResponse {
  success: true;
  message: string;
  data: {
    id: number;
    name: string;
    email: string;
    submitted_at: Date;
  };
}

/**
 * Validate email address format
 */
function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

/**
 * Validate phone number format (if provided)
 */
function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(phone);
}

/**
 * Sanitize string input to prevent XSS attacks
 */
function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/'/g, "''") // Escape single quotes for SQL
    .substring(0, 1000); // Limit length
}

/**
 * Validate contact form submission data
 */
function validateSubmission(data: Partial<ContactSubmission>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  // Validate name
  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Name is required';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (data.name.trim().length > 255) {
    errors.name = 'Name must be less than 255 characters';
  }

  // Validate email
  if (!data.email || data.email.trim().length === 0) {
    errors.email = 'Email address is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Invalid email address format';
  } else if (data.email.trim().length > 255) {
    errors.email = 'Email address must be less than 255 characters';
  }

  // Validate phone
  if (!data.phone || data.phone.trim().length === 0) {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhone(data.phone)) {
    errors.phone = 'Invalid phone number format';
  } else if (data.phone.trim().length > 50) {
    errors.phone = 'Phone number must be less than 50 characters';
  }

  // Validate message
  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Message is required';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Please provide more details (at least 10 characters)';
  } else if (data.message.trim().length > 5000) {
    errors.message = 'Message must be less than 5000 characters';
  }

  // Validate estimatedAmount (optional)
  if (data.estimatedAmount && data.estimatedAmount.trim().length > 50) {
    errors.estimatedAmount = 'Estimated amount must be less than 50 characters';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * POST handler for contact form submissions
 *
 * Request body:
 * {
 *   "name": string,
 *   "email": string,
 *   "phone": string,
 *   "estimatedAmount": string (optional),
 *   "message": string
 * }
 */
export async function POST(request: NextRequest): Promise<NextResponse<SuccessResponse | ErrorResponse>> {
  const startTime = Date.now();

  try {
    // Parse request body
    let requestBody: Partial<ContactSubmission>;
    try {
      requestBody = await request.json();
    } catch (parseError) {
      console.error('[Contact API] Failed to parse request body:', parseError);
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid JSON in request body',
        } as ErrorResponse,
        { status: 400 }
      );
    }

    // Validate request data
    const validation = validateSubmission(requestBody);

    if (!validation.valid) {
      console.error('[Contact API] Validation failed:', validation.errors);
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: validation.errors,
        } as ErrorResponse,
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitizedData = {
      name: sanitizeInput(requestBody.name!),
      email: sanitizeInput(requestBody.email!),
      phone: sanitizeInput(requestBody.phone!),
      estimatedAmount: requestBody.estimatedAmount ? sanitizeInput(requestBody.estimatedAmount) : null,
      message: sanitizeInput(requestBody.message!),
    };

    // Insert into database
    let result;
    try {
      result = await sql`
        INSERT INTO contact_submissions (
          name,
          email,
          phone,
          estimated_amount,
          message,
          status,
          submitted_at
        ) VALUES (
          ${sanitizedData.name},
          ${sanitizedData.email},
          ${sanitizedData.phone},
          ${sanitizedData.estimatedAmount},
          ${sanitizedData.message},
          'pending',
          CURRENT_TIMESTAMP
        ) RETURNING id, name, email, submitted_at
      `;
    } catch (dbError) {
      console.error('[Contact API] Database error:', dbError);

      // Check for unique constraint violations
      if (dbError instanceof Error && dbError.message.includes('duplicate key')) {
        return NextResponse.json(
          {
            success: false,
            error: 'A submission with this information already exists',
          } as ErrorResponse,
          { status: 409 }
        );
      }

      // Check for constraint violations
      if (dbError instanceof Error && dbError.message.includes('violates')) {
        return NextResponse.json(
          {
            success: false,
            error: 'Data validation failed',
          } as ErrorResponse,
          { status: 400 }
        );
      }

      // Generic database error
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to save submission. Please try again later.',
        } as ErrorResponse,
        { status: 500 }
      );
    }

    // Check if insertion was successful
    if (!result || result.rows.length === 0) {
      console.error('[Contact API] No rows returned after insert');
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to save submission',
        } as ErrorResponse,
        { status: 500 }
      );
    }

    const insertedRecord = result.rows[0];
    const duration = Date.now() - startTime;

    // Log successful submission
    console.log(`[Contact API] Submission #${insertedRecord.id} created in ${duration}ms`, {
      name: insertedRecord.name,
      email: insertedRecord.email,
    });

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Contact form submitted successfully',
        data: {
          id: insertedRecord.id,
          name: insertedRecord.name,
          email: insertedRecord.email,
          submitted_at: insertedRecord.submitted_at,
        },
      } as SuccessResponse,
      { status: 200 }
    );
  } catch (error) {
    // Catch any unexpected errors
    console.error('[Contact API] Unexpected error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred. Please try again later.',
      } as ErrorResponse,
      { status: 500 }
    );
  }
}

/**
 * GET handler - Return method not allowed
 */
export async function GET(): Promise<NextResponse<ErrorResponse>> {
  return NextResponse.json(
    {
      success: false,
      error: 'Method not allowed. Use POST to submit contact forms.',
    } as ErrorResponse,
    { status: 405 }
  );
}

/**
 * OPTIONS handler for CORS preflight requests
 */
export async function OPTIONS(): Promise<NextResponse> {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}
