-- Migration: Create counties table
-- Date: 2026-02-11
-- Description: Creates table for storing county/parish data from all target states
-- This replaces the static counties-data.ts file with dynamic database-driven data

-- ============================================================================
-- TABLE: counties
-- ============================================================================

-- Drop table if exists (for clean migration rollback)
-- Uncomment line below if you need to reset the table
-- DROP TABLE IF EXISTS counties CASCADE;

-- Create counties table
CREATE TABLE IF NOT EXISTS counties (
    -- Primary key
    id SERIAL PRIMARY KEY,

    -- Basic identification
    slug VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    state_code CHAR(2) NOT NULL,

    -- Demographics
    population INTEGER NOT NULL DEFAULT 0,

    -- Courthouse information (JSONB for flexibility)
    courthouse_address TEXT,
    courthouse_city VARCHAR(100),
    courthouse_zip VARCHAR(10),
    courthouse_phone VARCHAR(20),
    courthouse_fax VARCHAR(20),
    courthouse_email VARCHAR(255),
    courthouse_website VARCHAR(500),
    courthouse_hours TEXT,
    courthouse_image_url VARCHAR(500),

    -- Clerk information
    clerk_name VARCHAR(255),
    clerk_title VARCHAR(100) DEFAULT 'County Clerk',
    clerk_office VARCHAR(255),
    clerk_phone VARCHAR(20),

    -- Deadlines (JSONB for flexibility)
    deadlines_tax_deed_surplus VARCHAR(100),
    deadlines_foreclosure_surplus VARCHAR(100),
    deadlines_claim_window VARCHAR(100),

    -- Legal statutes
    laws_state_statute VARCHAR(100),
    laws_claim_type VARCHAR(100),
    laws_interest_rate VARCHAR(100),
    laws_max_claim VARCHAR(100),

    -- Geography
    coordinates_lat DECIMAL(10, 8),
    coordinates_lng DECIMAL(11, 8),
    area VARCHAR(100),

    -- Demographics
    demographics_median_income VARCHAR(50),
    demographics_median_home_value VARCHAR(50),
    demographics_poverty_rate VARCHAR(10),

    -- Statistics (optional)
    surplus_stats_avg_recovery VARCHAR(50),
    surplus_stats_success_rate VARCHAR(10),
    surplus_stats_avg_claims_per_month VARCHAR(50),

    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Constraints
    CONSTRAINT slug_not_empty CHECK (LENGTH(TRIM(slug)) > 0),
    CONSTRAINT name_not_empty CHECK (LENGTH(TRIM(name)) > 0),
    CONSTRAINT state_code_valid CHECK (state_code ~ '^[A-Z]{2}$'),
    CONSTRAINT population_positive CHECK (population >= 0)
);

-- Add comments for documentation
COMMENT ON TABLE counties IS 'Stores county/parish data for all target states (FL, TX, GA, AL, NC, TN, CA, CO, LA, SC, VA)';
COMMENT ON COLUMN counties.id IS 'Unique identifier';
COMMENT ON COLUMN counties.slug IS 'URL-friendly identifier (e.g., miami-dade, harris)';
COMMENT ON COLUMN counties.name IS 'County name (e.g., Miami-Dade County)';
COMMENT ON COLUMN counties.state IS 'Full state name (e.g., Florida)';
COMMENT ON COLUMN counties.state_code IS 'Two-letter state code (e.g., FL)';
COMMENT ON COLUMN counties.population IS 'County population from latest census';
COMMENT ON COLUMN counties.courthouse_address IS 'Physical courthouse address';
COMMENT ON COLUMN counties.clerk_title IS 'Clerk title (County Clerk or Clerk of Court)';

-- ============================================================================
-- INDEXES for performance optimization
-- ============================================================================

-- Index for slug lookups (county pages)
CREATE INDEX IF NOT EXISTS idx_counties_slug
    ON counties(slug);

-- Index for state queries (state pages)
CREATE INDEX IF NOT EXISTS idx_counties_state
    ON counties(state);

-- Index for state_code queries
CREATE INDEX IF NOT EXISTS idx_counties_state_code
    ON counties(state_code);

-- Composite index for state + name queries
CREATE INDEX IF NOT EXISTS idx_counties_state_name
    ON counties(state, name);

-- ============================================================================
-- TRIGGERS for auto-updating timestamps
-- ============================================================================

-- Create trigger function for updating updated_at
CREATE OR REPLACE FUNCTION update_counties_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger to counties table
DROP TRIGGER IF EXISTS update_counties_timestamp ON counties;
CREATE TRIGGER update_counties_timestamp
    BEFORE UPDATE ON counties
    FOR EACH ROW
    EXECUTE FUNCTION update_counties_updated_at();

-- ============================================================================
-- SUCCESS NOTIFICATION
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE 'counties table created successfully!';
    RAISE NOTICE 'Schema: id, slug, name, state, state_code, population, courthouse info, clerk info, deadlines, laws, geography, demographics, surplus stats';
    RAISE NOTICE 'Indexes: slug, state, state_code, state+name';
    RAISE NOTICE 'Trigger: Auto-update updated_at on modification';
    RAISE NOTICE 'Next step: Import county data from counties-data.ts';
END $$;
