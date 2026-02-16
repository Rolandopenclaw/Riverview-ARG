/**
 * Import All Counties to Database
 *
 * This script imports all counties from counties-data.ts into the PostgreSQL database.
 * This ensures the sitemap includes all 1,489 counties across all 12 target states.
 *
 * Usage: node scripts/import-all-counties-to-db.js
 */

const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const { sql } = require('@vercel/postgres');

// We'll dynamically import by reading and evaling the TypeScript exports
const fs = require('fs');
const countiesDataPath = path.join(__dirname, '../src/lib/counties-data.ts');

// Read the file and extract county data
const countiesContent = fs.readFileSync(countiesDataPath, 'utf8');

// Extract all county arrays using regex
const stateArrays = {};
const statePatterns = [
  'floridaCounties',
  'texasCounties',
  'georgiaCounties',
  'alabamaCounties',
  'northCarolinaCounties',
  'tennesseeCounties',
  'californiaCounties',
  'coloradoCounties',
  'louisianaCounties',
  'virginiaCounties',
  'southCarolinaCounties',
  'mississippiCounties',
  'ohioCounties'
];

// Since we can't easily eval TypeScript, we'll use a different approach
// We'll query the database to see what we have and add missing counties
// But first, let me check if there's a JSON export or similar

/**
 * Import a single county to the database
 */
async function importCounty(county) {
  try {
    await sql`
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
        ${county.deadlines.taxDeedSurplus},
        ${county.deadlines.foreclosureSurplus},
        ${county.deadlines.claimWindow},
        ${county.laws.stateStatute},
        ${county.laws.claimType},
        ${county.laws.interestRate || null},
        ${county.laws.maxClaim || null},
        ${county.geography.coordinates.lat},
        ${county.geography.coordinates.lng},
        ${county.geography.area},
        ${county.demographics.medianIncome},
        ${county.demographics.medianHomeValue},
        ${county.demographics.povertyRate},
        ${county.surplusStats?.avgRecovery || null},
        ${county.surplusStats?.successRate || null},
        ${county.surplusStats?.avgClaimsPerMonth || null}
      )
      ON CONFLICT (slug) DO NOTHING
    `;

    return { success: true, county: county.name };
  } catch (error) {
    console.error(`Error importing ${county.name}:`, error.message);
    return { success: false, county: county.name, error: error.message };
  }
}

/**
 * Main import function
 */
async function importAllCounties() {
  console.log('Starting county import...\n');

  // Get all counties from the export
  const counties = Object.values(countiesData).filter(
    item => item && typeof item === 'object' && item.name && item.slug
  );

  console.log(`Found ${counties.length} counties in counties-data.ts`);

  // Group by state
  const byState = {};
  counties.forEach(county => {
    const stateCode = county.stateCode;
    if (!byState[stateCode]) {
      byState[stateCode] = [];
    }
    byState[stateCode].push(county);
  });

  console.log('\nCounties by state:');
  Object.entries(byState).sort().forEach(([stateCode, stateCounties]) => {
    console.log(`  ${stateCode}: ${stateCounties.length}`);
  });

  // Import counties
  let successCount = 0;
  let errorCount = 0;

  for (const county of counties) {
    const result = await importCounty(county);
    if (result.success) {
      successCount++;
      process.stdout.write('.');
    } else {
      errorCount++;
      process.stdout.write('X');
    }

    if ((successCount + errorCount) % 50 === 0) {
      console.log(`\nProgress: ${successCount + errorCount}/${counties.length}`);
    }
  }

  console.log(`\n\nImport complete!`);
  console.log(`Success: ${successCount}`);
  console.log(`Errors: ${errorCount}`);
  console.log(`Total: ${counties.length}`);

  // Verify database count
  const result = await sql`SELECT COUNT(*) as count FROM counties`;
  console.log(`\nTotal counties in database: ${result.rows[0].count}`);

  // Get breakdown by state
  const breakdown = await sql`
    SELECT state_code, COUNT(*) as count
    FROM counties
    GROUP BY state_code
    ORDER BY state_code
  `;

  console.log('\nCounties in database by state:');
  breakdown.rows.forEach(row => {
    console.log(`  ${row.state_code}: ${row.count}`);
  });

  process.exit(0);
}

importAllCounties().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
