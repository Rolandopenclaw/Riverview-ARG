/**
 * API Route: Import County Data
 *
 * POST /api/import-counties
 *
 * This endpoint reads county data from src/lib/counties-data.ts
 * and imports it into the PostgreSQL counties table.
 */

import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { getAllCounties } from '@/lib/counties-data';

export async function POST() {
  try {
    console.log('🚀 Starting county data import...\n');

    // Get all counties from the static file
    const counties = getAllCounties();
    console.log(`📊 Found ${counties.length} counties in counties-data.ts\n`);

    let successCount = 0;
    let skipCount = 0;
    const errors: string[] = [];

    for (const county of counties) {
      try {
        // Extract coordinates
        const lat = county.geography?.coordinates?.lat || null;
        const lng = county.geography?.coordinates?.lng || null;

        // Extract deadlines
        const taxDeedSurplus = county.deadlines?.taxDeedSurplus || null;
        const foreclosureSurplus = county.deadlines?.foreclosureSurplus || null;
        const claimWindow = county.deadlines?.claimWindow || null;

        // Extract laws
        const stateStatute = county.laws?.stateStatute || null;
        const claimType = county.laws?.claimType || null;
        const interestRate = county.laws?.interestRate || null;
        const maxClaim = county.laws?.maxClaim || null;

        // Extract demographics
        const medianIncome = county.demographics?.medianIncome || null;
        const medianHomeValue = county.demographics?.medianHomeValue || null;
        const povertyRate = county.demographics?.povertyRate || null;

        // Extract surplus stats
        const avgRecovery = county.surplusStats?.avgRecovery || null;
        const successRate = county.surplusStats?.successRate || null;
        const avgClaimsPerMonth = county.surplusStats?.avgClaimsPerMonth || null;

        // Insert county
        const result = await sql`
          INSERT INTO counties (
            slug,
            name,
            state,
            state_code,
            population,
            courthouse_address,
            courthouse_city,
            courthouse_zip,
            courthouse_phone,
            courthouse_fax,
            courthouse_email,
            courthouse_website,
            courthouse_hours,
            courthouse_image_url,
            clerk_name,
            clerk_title,
            clerk_office,
            clerk_phone,
            deadlines_tax_deed_surplus,
            deadlines_foreclosure_surplus,
            deadlines_claim_window,
            laws_state_statute,
            laws_claim_type,
            laws_interest_rate,
            laws_max_claim,
            coordinates_lat,
            coordinates_lng,
            area,
            demographics_median_income,
            demographics_median_home_value,
            demographics_poverty_rate,
            surplus_stats_avg_recovery,
            surplus_stats_success_rate,
            surplus_stats_avg_claims_per_month
          ) VALUES (
            ${county.slug},
            ${county.name},
            ${county.state},
            ${county.stateCode},
            ${county.population},
            ${county.courthouse.address},
            ${county.courthouse.city},
            ${county.courthouse.zip},
            ${county.courthouse.phone},
            ${county.courthouse.fax || null},
            ${county.courthouse.email || null},
            ${county.courthouse.website || null},
            ${county.courthouse.hours || null},
            ${county.courthouse.imageUrl || null},
            ${county.clerk.name || null},
            ${county.clerk.title},
            ${county.clerk.office},
            ${county.clerk.phone || null},
            ${taxDeedSurplus},
            ${foreclosureSurplus},
            ${claimWindow},
            ${stateStatute},
            ${claimType},
            ${interestRate},
            ${maxClaim},
            ${lat},
            ${lng},
            ${county.geography?.area || null},
            ${medianIncome},
            ${medianHomeValue},
            ${povertyRate},
            ${avgRecovery},
            ${successRate},
            ${avgClaimsPerMonth}
          )
          ON CONFLICT (slug) DO NOTHING
          RETURNING id
        `;

        if (result.rows.length > 0) {
          successCount++;
        } else {
          skipCount++;
        }
      } catch (error: any) {
        errors.push(`${county.name}, ${county.state}: ${error.message}`);
      }
    }

    // Get total count in database
    const countResult = await sql`SELECT COUNT(*) as count FROM counties`;
    const totalCount = countResult.rows[0].count;

    return NextResponse.json({
      success: true,
      message: 'Import complete!',
      stats: {
        processed: counties.length,
        imported: successCount,
        skipped: skipCount,
        errors: errors.length,
        totalInDatabase: totalCount,
      },
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error('Import error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Allow GET to check import status
export async function GET() {
  try {
    const countResult = await sql`SELECT COUNT(*) as count FROM counties`;
    const count = countResult.rows[0].count;

    return NextResponse.json({
      success: true,
      countiesCount: count,
      message: `Database contains ${count} counties`,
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
