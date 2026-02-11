/**
 * Import County Data to Database
 *
 * Run with: npx tsx scripts/import-counties-data.ts
 */

import { config } from 'dotenv';
import { sql } from '@vercel/postgres';
import { getAllCounties } from '../src/lib/counties-data';

const { error } = config({ path: '.env.local' });
if (error) {
  console.warn('Warning: .env.local not found');
}

process.env.DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;

async function importCounties() {
  console.log('🚀 Starting county data import...\n');

  try {
    const counties = getAllCounties();
    console.log(`📊 Found ${counties.length} counties in counties-data.ts\n`);

    let successCount = 0;
    let skipCount = 0;
    const errors: string[] = [];

    for (const county of counties) {
      try {
        const lat = county.geography?.coordinates?.lat || null;
        const lng = county.geography?.coordinates?.lng || null;

        const taxDeedSurplus = county.deadlines?.taxDeedSurplus || null;
        const foreclosureSurplus = county.deadlines?.foreclosureSurplus || null;
        const claimWindow = county.deadlines?.claimWindow || null;

        const stateStatute = county.laws?.stateStatute || null;
        const claimType = county.laws?.claimType || null;
        const interestRate = county.laws?.interestRate || null;
        const maxClaim = county.laws?.maxClaim || null;

        const medianIncome = county.demographics?.medianIncome || null;
        const medianHomeValue = county.demographics?.medianHomeValue || null;
        const povertyRate = county.demographics?.povertyRate || null;

        const avgRecovery = county.surplusStats?.avgRecovery || null;
        const successRate = county.surplusStats?.successRate || null;
        const avgClaimsPerMonth = county.surplusStats?.avgClaimsPerMonth || null;

        const result = await sql`
          INSERT INTO counties (
            slug, name, state, state_code, population,
            courthouse_address, courthouse_city, courthouse_zip, courthouse_phone,
            courthouse_fax, courthouse_email, courthouse_website, courthouse_hours, courthouse_image_url,
            clerk_name, clerk_title, clerk_office, clerk_phone,
            deadlines_tax_deed_surplus, deadlines_foreclosure_surplus, deadlines_claim_window,
            laws_state_statute, laws_claim_type, laws_interest_rate, laws_max_claim,
            coordinates_lat, coordinates_lng, area,
            demographics_median_income, demographics_median_home_value, demographics_poverty_rate,
            surplus_stats_avg_recovery, surplus_stats_success_rate, surplus_stats_avg_claims_per_month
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
          process.stdout.write(`\r✅ Progress: ${successCount}/${counties.length} counties imported`);
        } else {
          skipCount++;
        }
      } catch (error: any) {
        errors.push(`${county.name}, ${county.state}: ${error.message}`);
      }
    }

    console.log(`\n\n✅ Import complete!`);
    console.log(`   Imported: ${successCount} counties`);
    console.log(`   Skipped: ${skipCount} counties`);
    console.log(`   Errors: ${errors.length}`);

    if (errors.length > 0) {
      console.log('\n❌ Errors:');
      errors.slice(0, 5).forEach(e => console.log(`   - ${e}`));
      if (errors.length > 5) {
        console.log(`   ... and ${errors.length - 5} more`);
      }
    }

    const countResult = await sql`SELECT COUNT(*) as count FROM counties`;
    console.log(`\n📊 Total counties in database: ${countResult.rows[0].count}\n`);

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Fatal error during import:', error);
    process.exit(1);
  }
}

importCounties();
