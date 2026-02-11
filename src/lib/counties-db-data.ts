/**
 * County Data from Database
 *
 * This module provides the same interface as counties-data.ts
 * but fetches data from the PostgreSQL database instead of static file.
 */

import { sql } from '@vercel/postgres';
export type { CountyData } from './counties-data';

// Cache for performance (can be disabled by setting environment variable)
const USE_CACHE = process.env.USE_DB_CACHE !== 'false';
let cache: CountyData[] | null = null;

/**
 * Transform database row to CountyData object
 */
function transformToCountyData(row: any): CountyData {
  return {
    id: row.slug,
    name: row.name,
    state: row.state,
    stateCode: row.state_code,
    slug: row.slug,
    population: row.population,
    majorCities: [], // Would come from cities table if needed
    courthouse: {
      address: row.courthouse_address || '',
      city: row.courthouse_city || '',
      zip: row.courthouse_zip || '',
      phone: row.courthouse_phone || '',
      fax: row.courthouse_fax || undefined,
      email: row.courthouse_email || undefined,
      website: row.courthouse_website || undefined,
      hours: row.courthouse_hours || undefined,
      imageUrl: row.courthouse_image_url || undefined,
    },
    clerk: {
      name: row.clerk_name || undefined,
      title: row.clerk_title,
      office: row.clerk_office,
      phone: row.clerk_phone || undefined,
    },
    deadlines: {
      taxDeedSurplus: row.deadlines_tax_deed_surplus || '',
      foreclosureSurplus: row.deadlines_foreclosure_surplus || '',
      claimWindow: row.deadlines_claim_window || '',
    },
    laws: {
      stateStatute: row.laws_state_statute || '',
      claimType: row.laws_claim_type || '',
      interestRate: row.laws_interest_rate || undefined,
      maxClaim: row.laws_max_claim || undefined,
    },
    geography: {
      coordinates: {
        lat: row.coordinates_lat || 0,
        lng: row.coordinates_lng || 0,
      },
      area: row.area || '',
      neighbors: [], // Would come from neighbors table or JSON field
    },
    demographics: {
      medianIncome: row.demographics_median_income || '',
      medianHomeValue: row.demographics_median_home_value || '',
      povertyRate: row.demographics_poverty_rate || '',
    },
    surplusStats: row.surplus_stats_avg_recovery
      ? {
          avgRecovery: row.surplus_stats_avg_recovery,
          successRate: row.surplus_stats_success_rate || '',
          avgClaimsPerMonth: row.surplus_stats_avg_claims_per_month || '',
        }
      : undefined,
  };
}

/**
 * Get all counties from database
 */
export async function getAllCounties(): Promise<CountyData[]> {
  // Return cache if available and enabled
  if (USE_CACHE && cache) {
    return cache;
  }

  try {
    const result = await sql`
      SELECT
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
      FROM counties
      ORDER BY state, name
    `;

    cache = result.rows.map(transformToCountyData);
    return cache;
  } catch (error) {
    console.error('Error fetching counties from database:', error);
    // Fallback to empty array
    return [];
  }
}

/**
 * Get county by slug from database
 */
export async function getCountyBySlug(slug: string): Promise<CountyData | null> {
  try {
    const result = await sql`
      SELECT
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
      FROM counties
      WHERE slug = ${slug}
    `;

    if (result.rows.length === 0) {
      return null;
    }

    return transformToCountyData(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching county ${slug} from database:`, error);
    return null;
  }
}

/**
 * Clear the cache (call after data updates)
 */
export function clearCache() {
  cache = null;
}
