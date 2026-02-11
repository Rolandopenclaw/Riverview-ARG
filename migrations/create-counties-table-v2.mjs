/**
 * Create Counties Table
 *
 * Run with: node migrations/create-counties-table-v2.mjs
 */

import { sql } from '@vercel/postgres';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';

const migrationSQL = fs.readFileSync(
  path.join(process.cwd(), 'migrations', '005_create_counties_table.sql'),
  'utf-8'
);

console.log('🚀 Creating counties table...\n');

try {
  // Create the custom enum type
  await sql`
    DO $$ BEGIN
        CREATE TYPE IF NOT EXISTS recovery_type AS ENUM (
            'received',
            'filing'
        );
    EXCEPTION
        WHEN duplicate_object THEN null;
    END $$;
  `;

  console.log('✅ Created recovery_type enum (if not exists)');

  // Create the counties table
  await sql`
    CREATE TABLE IF NOT EXISTS counties (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(100) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        state VARCHAR(50) NOT NULL,
        state_code CHAR(2) NOT NULL,
        population INTEGER NOT NULL DEFAULT 0,
        courthouse_address TEXT,
        courthouse_city VARCHAR(100),
        courthouse_zip VARCHAR(10),
        courthouse_phone VARCHAR(20),
        courthouse_fax VARCHAR(20),
        courthouse_email VARCHAR(255),
        courthouse_website VARCHAR(500),
        courthouse_hours TEXT,
        courthouse_image_url VARCHAR(500),
        clerk_name VARCHAR(255),
        clerk_title VARCHAR(100) DEFAULT 'County Clerk',
        clerk_office VARCHAR(255),
        clerk_phone VARCHAR(20),
        deadlines_tax_deed_surplus VARCHAR(100),
        deadlines_foreclosure_surplus VARCHAR(100),
        deadlines_claim_window VARCHAR(100),
        laws_state_statute VARCHAR(100),
        laws_claim_type VARCHAR(100),
        laws_interest_rate VARCHAR(100),
        laws_max_claim VARCHAR(100),
        coordinates_lat DECIMAL(10, 8),
        coordinates_lng DECIMAL(11, 8),
        area VARCHAR(100),
        demographics_median_income VARCHAR(50),
        demographics_median_home_value VARCHAR(50),
        demographics_poverty_rate VARCHAR(10),
        surplus_stats_avg_recovery VARCHAR(50),
        surplus_stats_success_rate VARCHAR(10),
        surplus_stats_avg_claims_per_month VARCHAR(50),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `;

  console.log('✅ Created counties table');

  // Create indexes
  await sql`CREATE INDEX IF NOT EXISTS idx_counties_slug ON counties(slug)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_counties_state ON counties(state)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_counties_state_code ON counties(state_code)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_counties_state_name ON counties(state, name)`;
  console.log('✅ Created indexes');

  // Create trigger function
  await sql`
    CREATE OR REPLACE FUNCTION update_counties_updated_at()
    RETURNS TRIGGER AS $$
    BEGIN
        NEW.updated_at = CURRENT_TIMESTAMP;
        RETURN NEW;
    END;
    $$ LANGUAGE plpgsql
  `;

  // Create trigger
  await sql`DROP TRIGGER IF EXISTS update_counties_timestamp ON counties`;
  await sql`
    CREATE TRIGGER update_counties_timestamp
    BEFORE UPDATE ON counties
    FOR EACH ROW
    EXECUTE FUNCTION update_counties_updated_at()
  `;
  console.log('✅ Created trigger');

  console.log('\n✅ Counties table created successfully!\n');

  // Verify
  const result = await sql`SELECT COUNT(*) as count FROM counties`;
  console.log(`📊 Current counties in database: ${result.rows[0].count}\n`);

  process.exit(0);
} catch (error) {
  console.error('\n❌ Fatal error:', error);
  process.exit(1);
}
