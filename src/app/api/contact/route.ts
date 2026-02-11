/**
 * Contact Form API Endpoint
 *
 * POST /api/contact
 *
 * This endpoint receives contact form submissions from individuals
 * seeking surplus recovery services, validates the data, stores it
 * in the PostgreSQL database, and returns appropriate responses.
 *
 * Feature #4: Create Contact Form API Endpoint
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
 * Type definition for employer contact form submission
 */
interface EmployerContactSubmission {
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  requirements: string;
}

/**
 * Type definition for individual contact form submission
 */
interface IndividualContactSubmission {
  name: string;
  email: string;
  phone: string;
  estimatedAmount?: string | null;
  message: string;
}

/**
 * Type definition for API request body (supports both formats)
 */
interface ContactSubmission {
  company_name?: string;
  contact_name?: string;
  name?: string;
  email: string;
  phone?: string;
  requirements?: string;
  estimatedAmount?: string | null;
  message?: string;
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
    company_name: string;
    contact_name: string;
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
 * Validate contact form submission data (handles both employer and individual formats)
 */
function validateSubmission(data: Partial<ContactSubmission>): {
  valid: boolean;
  errors: Record<string, string>;
  submissionType: 'employer' | 'individual';
} {
  const errors: Record<string, string> = {};

  // Determine submission type
  const isEmployer = 'company_name' in data && 'contact_name' in data;
  const isIndividual = 'name' in data && 'message' in data;

  if (!isEmployer && !isIndividual) {
    return {
      valid: false,
      errors: { form: 'Invalid form submission format' },
      submissionType: 'employer'
    };
  }

  const submissionType = isEmployer ? 'employer' : 'individual';

  // Validate employer submission
  if (isEmployer) {
    const employerData = data as ContactSubmission;

    // Validate company_name
    if (!employerData.company_name || employerData.company_name.trim().length === 0) {
      errors.company_name = 'Company name is required';
    } else if (employerData.company_name.trim().length > 255) {
      errors.company_name = 'Company name must be less than 255 characters';
    }

    // Validate contact_name
    if (!employerData.contact_name || employerData.contact_name.trim().length === 0) {
      errors.contact_name = 'Contact name is required';
    } else if (employerData.contact_name.trim().length > 255) {
      errors.contact_name = 'Contact name must be less than 255 characters';
    }

    // Validate email
    if (!employerData.email || employerData.email.trim().length === 0) {
      errors.email = 'Email address is required';
    } else if (!isValidEmail(employerData.email)) {
      errors.email = 'Invalid email address format';
    } else if (employerData.email.trim().length > 255) {
      errors.email = 'Email address must be less than 255 characters';
    }

    // Validate phone (optional)
    if (employerData.phone && employerData.phone.trim().length > 0) {
      if (!isValidPhone(employerData.phone)) {
        errors.phone = 'Invalid phone number format';
      } else if (employerData.phone.trim().length > 50) {
        errors.phone = 'Phone number must be less than 50 characters';
      }
    }

    // Validate requirements
    if (!employerData.requirements || employerData.requirements.trim().length === 0) {
      errors.requirements = 'Requirements field is required';
    } else if (employerData.requirements.trim().length < 10) {
      errors.requirements = 'Please provide more details (at least 10 characters)';
    } else if (employerData.requirements.trim().length > 5000) {
      errors.requirements = 'Requirements must be less than 5000 characters';
    }
  }

  // Validate individual submission
  if (isIndividual) {
    const individualData = data as ContactSubmission;

    // Validate name
    if (!individualData.name || individualData.name.trim().length === 0) {
      errors.name = 'Name is required';
    } else if (individualData.name.trim().length > 255) {
      errors.name = 'Name must be less than 255 characters';
    }

    // Validate email
    if (!individualData.email || individualData.email.trim().length === 0) {
      errors.email = 'Email address is required';
    } else if (!isValidEmail(individualData.email)) {
      errors.email = 'Invalid email address format';
    } else if (individualData.email.trim().length > 255) {
      errors.email = 'Email address must be less than 255 characters';
    }

    // Validate phone
    if (!individualData.phone || individualData.phone.trim().length === 0) {
      errors.phone = 'Phone number is required';
    } else if (!isValidPhone(individualData.phone)) {
      errors.phone = 'Invalid phone number format';
    } else if (individualData.phone.trim().length > 50) {
      errors.phone = 'Phone number must be less than 50 characters';
    }

    // Validate message
    if (!individualData.message || individualData.message.trim().length === 0) {
      errors.message = 'Message is required';
    } else if (individualData.message.trim().length < 10) {
      errors.message = 'Please provide more details (at least 10 characters)';
    } else if (individualData.message.trim().length > 5000) {
      errors.message = 'Message must be less than 5000 characters';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    submissionType
  };
}

/**
 * POST handler for contact form submissions
 *
 * Request body:
 * {
 *   "company_name": string,
 *   "contact_name": string,
 *   "email": string,
 *   "phone": string (optional),
 *   "requirements": string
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

    // Normalize individual submission to employer format for database
    let company_name: string;
    let contact_name: string;
    let requirements: string;

    if (validation.submissionType === 'individual') {
      const individualData = requestBody as ContactSubmission;
      // Map individual fields to employer schema
      company_name = 'Individual'; // Placeholder for individual submissions
      contact_name = sanitizeInput(individualData.name!);
      requirements = sanitizeInput(
        `Estimated Amount: ${individualData.estimatedAmount || 'Not specified'}\n\nMessage: ${individualData.message}`
      );
    } else {
      const employerData = requestBody as ContactSubmission;
      company_name = sanitizeInput(employerData.company_name!);
      contact_name = sanitizeInput(employerData.contact_name!);
      requirements = sanitizeInput(employerData.requirements!);
    }

    // Sanitize inputs
    const sanitizedData = {
      company_name,
      contact_name,
      email: sanitizeInput(requestBody.email!),
      phone: requestBody.phone ? sanitizeInput(requestBody.phone) : null,
      requirements,
    };

    // Insert into database
    let result;
    try {
      result = await sql`
        INSERT INTO contact_submissions (
          company_name,
          contact_name,
          email,
          phone,
          requirements,
          status,
          submitted_at
        ) VALUES (
          ${sanitizedData.company_name},
          ${sanitizedData.contact_name},
          ${sanitizedData.email},
          ${sanitizedData.phone || null},
          ${sanitizedData.requirements},
          'pending',
          CURRENT_TIMESTAMP
        ) RETURNING id, company_name, contact_name, email, submitted_at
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
      company: insertedRecord.company_name,
      email: insertedRecord.email,
    });

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Contact form submitted successfully',
        data: {
          id: insertedRecord.id,
          company_name: insertedRecord.company_name,
          contact_name: insertedRecord.contact_name,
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
