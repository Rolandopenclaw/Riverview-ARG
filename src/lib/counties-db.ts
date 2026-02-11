/**
 * County Data from Database
 *
 * This module provides functions to fetch county data from the PostgreSQL database
 * and transform it into CountyData objects compatible with existing components.
 */

import { db } from './db';
import type { CountyData } from './counties-data';

export interface DbCounty {
  id: number;
  slug: string;
  name: string;
  state: string;
  state_code: string;
  population: number;
  courthouse_address: string | null;
  courthouse_city: string | null;
  courthouse_zip: string | null;
  courthouse_phone: string | null;
  courthouse_fax: string | null;
  courthouse_email: string | null;
  courthouse_website: string | null;
  courthouse_hours: string | null;
  courthouse_image_url: string | null;
  clerk_name: string | null;
  clerk_title: string;
  clerk_office: string;
  clerk_phone: string | null;
  deadlines_tax_deed_surplus: string | null;
  deadlines_foreclosure_surplus: string | null;
  deadlines_claim_window: string | null;
  laws_state_statute: string | null;
  laws_claim_type: string | null;
  laws_interest_rate: string | null;
  laws_max_claim: string | null;
  coordinates_lat: number | null;
  coordinates_lng: number | null;
  area: string | null;
  demographics_median_income: string | null;
  demographics_median_home_value: string | null;
  demographics_poverty_rate: string | null;
  surplus_stats_avg_recovery: string | null;
  surplus_stats_success_rate: string | null;
  surplus_stats_avg_claims_per_month: string | null;
  created_at: Date;
  updated_at: Date;
}

/**
 * Transform database row into CountyData object
 */
function transformToCountyData(dbCounty: DbCounty): CountyData {
  return {
    id: dbCounty.slug,
    name: dbCounty.name,
    state: dbCounty.state,
    stateCode: dbCounty.state_code,
    slug: dbCounty.slug,
    population: dbCounty.population,
    majorCities: [], // Will be populated separately if cities table is added
    courthouse: {
      address: dbCounty.courthouse_address || '',
      city: dbCounty.courthouse_city || '',
      zip: dbCounty.courthouse_zip || '',
      phone: dbCounty.courthouse_phone || '',
      fax: dbCounty.courthouse_fax || undefined,
      email: dbCounty.courthouse_email || undefined,
      website: dbCounty.courthouse_website || undefined,
      hours: dbCounty.courthouse_hours || undefined,
      imageUrl: dbCounty.courthouse_image_url || undefined,
    },
    clerk: {
      name: dbCounty.clerk_name || undefined,
      title: dbCounty.clerk_title,
      office: dbCounty.clerk_office,
      phone: dbCounty.clerk_phone || undefined,
    },
    deadlines: {
      taxDeedSurplus: dbCounty.deadlines_tax_deed_surplus || '',
      foreclosureSurplus: dbCounty.deadlines_foreclosure_surplus || '',
      claimWindow: dbCounty.deadlines_claim_window || '',
    },
    laws: {
      stateStatute: dbCounty.laws_state_statute || '',
      claimType: dbCounty.laws_claim_type || '',
      interestRate: dbCounty.laws_interest_rate || undefined,
      maxClaim: dbCounty.laws_max_claim || undefined,
    },
    geography: {
      coordinates: {
        lat: dbCounty.coordinates_lat || 0,
        lng: dbCounty.coordinates_lng || 0,
      },
      area: dbCounty.area || '',
      neighbors: [], // Will be populated from neighbors JSON or separate table
    },
    demographics: {
      medianIncome: dbCounty.demographics_median_income || '',
      medianHomeValue: dbCounty.demographics_median_home_value || '',
      povertyRate: dbCounty.demographics_poverty_rate || '',
    },
    surplusStats: dbCounty.surplus_stats_avg_recovery
      ? {
          avgRecovery: dbCounty.surplus_stats_avg_recovery,
          successRate: dbCounty.surplus_stats_success_rate || '',
          avgClaimsPerMonth: dbCounty.surplus_stats_avg_claims_per_month || '',
        }
      : undefined,
  };
}

/**
 * Get all counties from database
 */
export async function getAllCounties(): Promise<CountyData[]> {
  const result = await db.counties.getAll();
  return result.rows.map(transformToCountyData);
}

/**
 * Get county by slug from database
 */
export async function getCountyBySlug(slug: string): Promise<CountyData | null> {
  const result = await db.counties.getBySlug(slug);

  if (result.rows.length === 0) {
    return null;
  }

  return transformToCountyData(result.rows[0]);
}

/**
 * Get counties by state from database
 */
export async function getCountiesByState(state: string): Promise<CountyData[]> {
  const result = await db.counties.getByState(state);
  return result.rows.map(transformToCountyData);
}

/**
 * Get counties by state code from database
 */
export async function getCountiesByStateCode(stateCode: string): Promise<CountyData[]> {
  const result = await db.counties.getByStateCode(stateCode);
  return result.rows.map(transformToCountyData);
}

/**
 * Search counties by name
 */
export async function searchCounties(searchTerm: string): Promise<CountyData[]> {
  const result = await db.counties.searchByName(searchTerm);
  return result.rows.map(transformToCountyData);
}
