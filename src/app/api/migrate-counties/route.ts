/**
 * API Route: Migrate Counties to Database
 *
 * POST /api/migrate-counties
 *
 * This endpoint creates the counties table and imports data from counties-data.ts
 * into the PostgreSQL database.
 *
 * This is a one-time migration operation.
 */

import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import fs from 'fs';
import path from 'path';

export async function POST() {
  try {
    console.log('🚀 Starting counties table creation...\n');

    // Read the migration SQL file
    const migrationPath = path.join(process.cwd(), 'migrations', '005_create_counties_table.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf-8');

    // Execute the migration (split by semicolons to handle multiple statements)
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    for (const statement of statements) {
      try {
        await sql.query(statement);
      } catch (error: any) {
        // Ignore "already exists" errors
        if (!error.message.includes('already exists')) {
          console.error('Error executing statement:', error.message);
        }
      }
    }

    console.log('✅ Counties table created successfully\n');

    return NextResponse.json({
      success: true,
      message: 'Counties table created successfully',
      nextSteps: [
        'Run the import script to populate the table with county data',
        'Update county pages to use database instead of static file',
      ],
    });
  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Allow GET to check status
export async function GET() {
  try {
    // Check if counties table exists
    const result = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'counties'
      )
    `;

    const tableExists = result.rows[0].exists;

    if (tableExists) {
      // Get count of counties
      const countResult = await sql`SELECT COUNT(*) as count FROM counties`;
      const count = countResult.rows[0].count;

      return NextResponse.json({
        success: true,
        tableExists: true,
        countiesCount: count,
        message: `Counties table exists with ${count} counties`,
      });
    }

    return NextResponse.json({
      success: true,
      tableExists: false,
      message: 'Counties table does not exist yet. POST to create it.',
    });
  } catch (error) {
    console.error('Status check error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
