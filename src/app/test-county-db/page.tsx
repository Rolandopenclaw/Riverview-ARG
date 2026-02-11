/**
 * Test Page: County Database Integration
 *
 * This page tests fetching county data from the database instead of
 * the static counties-data.ts file.
 */

import { sql } from '@vercel/postgres';
import { CountyPageTemplate } from '@/components/county';

// Test fetching county data from database
async function getCountyFromDB(slug: string) {
  try {
    const result = await sql`
      SELECT
        slug,
        name,
        state,
        state_code as "stateCode",
        population,
        courthouse_address as "courthouseAddress",
        courthouse_city as "courthouseCity",
        courthouse_zip as "courthouseZip",
        courthouse_phone as "courthousePhone",
        courthouse_fax as "courthouseFax",
        courthouse_email as "courthouseEmail",
        courthouse_website as "courthouseWebsite",
        courthouse_hours as "courthouseHours",
        courthouse_image_url as "courthouseImageUrl",
        clerk_name as "clerkName",
        clerk_title as "clerkTitle",
        clerk_office as "clerkOffice",
        clerk_phone as "clerkPhone",
        deadlines_tax_deed_surplus as "deadlineTaxDeed",
        deadlines_foreclosure_surplus as "deadlineForeclosure",
        deadlines_claim_window as "deadlineClaimWindow",
        laws_state_statute as "lawStatute",
        laws_claim_type as "lawClaimType",
        laws_interest_rate as "lawInterestRate",
        laws_max_claim as "lawMaxClaim",
        coordinates_lat as "coordinatesLat",
        coordinates_lng as "coordinatesLng",
        area,
        demographics_median_income as "medianIncome",
        demographics_median_home_value as "medianHomeValue",
        demographics_poverty_rate as "povertyRate"
      FROM counties
      WHERE slug = ${slug}
    `;

    if (result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];

    // Transform DB row to CountyData shape
    return {
      id: row.slug,
      name: row.name,
      state: row.state,
      stateCode: row.stateCode,
      slug: row.slug,
      population: row.population,
      majorCities: [], // Would come from cities table
      courthouse: {
        address: row.courthouseAddress || '',
        city: row.courthouseCity || '',
        zip: row.courthouseZip || '',
        phone: row.courthousePhone || '',
        fax: row.courthouseFax || undefined,
        email: row.courthouseEmail || undefined,
        website: row.courthouseWebsite || undefined,
        hours: row.courthouseHours || undefined,
        imageUrl: row.courthouseImageUrl || undefined,
      },
      clerk: {
        name: row.clerkName || undefined,
        title: row.clerkTitle,
        office: row.clerkOffice,
        phone: row.clerkPhone || undefined,
      },
      deadlines: {
        taxDeedSurplus: row.deadlineTaxDeed || '',
        foreclosureSurplus: row.deadlineForeclosure || '',
        claimWindow: row.deadlineClaimWindow || '',
      },
      laws: {
        stateStatute: row.lawStatute || '',
        claimType: row.lawClaimType || '',
        interestRate: row.lawInterestRate || undefined,
        maxClaim: row.lawMaxClaim || undefined,
      },
      geography: {
        coordinates: {
          lat: row.coordinatesLat || 0,
          lng: row.coordinatesLng || 0,
        },
        area: row.area || '',
        neighbors: [],
      },
      demographics: {
        medianIncome: row.medianIncome || '',
        medianHomeValue: row.medianHomeValue || '',
        povertyRate: row.povertyRate || '',
      },
    };
  } catch (error) {
    console.error('Error fetching county from DB:', error);
    return null;
  }
}

export const metadata = {
  title: 'Test: County Database Integration',
  description: 'Testing county data from PostgreSQL database',
};

export default async function TestCountyDBPage() {
  // Try to fetch Miami-Dade from database
  const county = await getCountyFromDB('miami-dade');

  if (!county) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>❌ County Not Found</h1>
        <p>Could not find county data in database. The counties table may not exist yet.</p>
        <p>Run the migration to create the table and import county data.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: 'green', marginBottom: '1rem' }}>
        ✅ County Data from Database
      </h1>

      <div style={{ marginBottom: '2rem', padding: '1rem', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2>Database Integration Test</h2>
        <p><strong>County Name:</strong> {county.name}</p>
        <p><strong>State:</strong> {county.state} ({county.stateCode})</p>
        <p><strong>Population:</strong> {county.population.toLocaleString()}</p>
        <p><strong>Courthouse:</strong> {county.courthouse.address}, {county.courthouse.city}, {county.courthouse.zip}</p>
        <p><strong>Courthouse Phone:</strong> {county.courthouse.phone}</p>
        <p><strong>Clerk:</strong> {county.clerk.title} - {county.clerk.office}</p>
        {county.clerk.name && <p><strong>Clerk Name:</strong> {county.clerk.name}</p>}
        <p><strong>Tax Deed Deadline:</strong> {county.deadlines.taxDeedSurplus}</p>
        <p><strong>Foreclosure Deadline:</strong> {county.deadlines.foreclosureSurplus}</p>
        <p><strong>Claim Window:</strong> {county.deadlines.claimWindow}</p>
        <p><strong>State Statute:</strong> {county.laws.stateStatute}</p>
        <p><strong>Median Income:</strong> {county.demographics.medianIncome}</p>
      </div>

      <p style={{ color: '#666' }}>
        This county data was fetched from the PostgreSQL database, not from the static
        counties-data.ts file.
      </p>

      <CountyPageTemplate
        county={county}
        baseUrl="https://riverviewassetsrecoverygroup.com"
      />
    </div>
  );
}
