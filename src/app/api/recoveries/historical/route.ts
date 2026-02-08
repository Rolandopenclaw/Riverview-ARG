/**
 * API Route: GET /api/recoveries/historical
 *
 * Fetches historical recovery data from the database for display on the homepage.
 *
 * Query Parameters:
 * - limit: Number of records to return (default: 10, max: 50)
 * - state: Filter by state name (optional, e.g., "Florida")
 * - county: Filter by county name (optional, e.g., "Miami-Dade")
 * - type: Filter by recovery type (optional: "received" or "filing")
 *
 * Returns: JSON array of historical recovery records
 */

import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

interface HistoricalRecovery {
  id: number;
  state: string;
  county: string;
  amount: string;
  type: 'received' | 'filing';
  date: string;
  anonymous: boolean;
}

/**
 * GET /api/recoveries/historical
 *
 * Returns historical recovery data with optional filtering
 */
export async function GET(request: NextRequest) {
  try {
    // Parse query parameters
    const searchParams = request.nextUrl.searchParams;

    // Get and validate limit parameter
    let limit = 10;
    if (searchParams.has('limit')) {
      const limitParam = parseInt(searchParams.get('limit') || '10');
      limit = Math.min(Math.max(limitParam, 1), 50); // Clamp between 1 and 50
    }

    // Get optional filter parameters
    const state = searchParams.get('state');
    const county = searchParams.get('county');
    const type = searchParams.get('type');

    // Validate type parameter if provided
    if (type && type !== 'received' && type !== 'filing') {
      return NextResponse.json(
        {
          error: 'Invalid type parameter',
          message: 'Type must be either "received" or "filing"'
        },
        { status: 400 }
      );
    }

    // Build WHERE clause conditions
    const conditions: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (state) {
      conditions.push(`state = $${paramIndex++}`);
      params.push(state);
    }

    if (county) {
      conditions.push(`county = $${paramIndex++}`);
      params.push(county);
    }

    if (type) {
      conditions.push(`type = $${paramIndex++}`);
      params.push(type);
    }

    // Construct WHERE clause
    const whereClause = conditions.length > 0
      ? `WHERE ${conditions.join(' AND ')}`
      : '';

    // Build complete query
    const queryText = `
      SELECT * FROM historical_recoveries
      ${whereClause}
      ORDER BY date DESC
      LIMIT $${paramIndex}
    `;
    params.push(limit);

    // Execute query with parameters
    const result = await sql.query(queryText, params);

    // Transform data for API response
    const recoveries: HistoricalRecovery[] = result.rows.map((row: any) => ({
      id: row.id,
      state: row.state,
      county: row.county,
      amount: row.amount,
      type: row.type,
      date: row.date,
      anonymous: row.anonymous
    }));

    // Return success response
    return NextResponse.json(
      {
        success: true,
        data: recoveries,
        count: recoveries.length,
        filters: {
          limit,
          state: state || null,
          county: county || null,
          type: type || null
        }
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
        }
      }
    );
  } catch (error) {
    console.error('API Error - /api/recoveries/historical:', error);

    // Return error response
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch historical recoveries',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
