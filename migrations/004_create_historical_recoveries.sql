-- Migration: Create historical_recoveries table
-- Date: 2026-02-08
-- Description: Creates table for storing historical recovery data from the last 5 years (2021-2025)
-- This data will be displayed on the homepage to replace the removed Activity Feed

-- ============================================================================
-- TABLE: historical_recoveries
-- ============================================================================

-- Drop table if exists (for clean migration rollback)
-- Uncomment the line below if you need to reset the table
-- DROP TABLE IF EXISTS historical_recoveries CASCADE;

-- Create custom enum type for recovery type
DO $$ BEGIN
    CREATE TYPE recovery_type AS ENUM (
        'received',
        'filing'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create historical_recoveries table
CREATE TABLE IF NOT EXISTS historical_recoveries (
    -- Primary key
    id SERIAL PRIMARY KEY,

    -- Location information
    state VARCHAR(100) NOT NULL,
    county VARCHAR(100) NOT NULL,

    -- Recovery details
    amount DECIMAL(12, 2) NOT NULL,
    type recovery_type NOT NULL,

    -- Date information
    date DATE NOT NULL,

    -- Privacy flag
    anonymous BOOLEAN DEFAULT true,

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Constraints
    CONSTRAINT state_not_empty CHECK (LENGTH(TRIM(state)) > 0),
    CONSTRAINT county_not_empty CHECK (LENGTH(TRIM(county)) > 0),
    CONSTRAINT amount_positive CHECK (amount > 0),
    CONSTRAINT amount_reasonable CHECK (amount <= 1000000), -- Max $1M per recovery
    CONSTRAINT date_within_range CHECK (
        date >= '2021-01-01' AND
        date <= CURRENT_DATE
    )
);

-- Add comments for documentation
COMMENT ON TABLE historical_recoveries IS 'Stores historical recovery data from the last 5 years (2021-2025) for homepage display';
COMMENT ON COLUMN historical_recoveries.id IS 'Unique identifier for each recovery record';
COMMENT ON COLUMN historical_recoveries.state IS 'US state where the recovery occurred (e.g., Florida, Texas)';
COMMENT ON COLUMN historical_recoveries.county IS 'County where the recovery occurred (e.g., Miami-Dade, Harris)';
COMMENT ON COLUMN historical_recoveries.amount IS 'Recovery amount in USD (e.g., 15000.00 = $15,000)';
COMMENT ON COLUMN historical_recoveries.type IS 'Recovery type: received (money people got) or filing (money people are about to get)';
COMMENT ON COLUMN historical_recoveries.date IS 'Date when the recovery occurred';
COMMENT ON COLUMN historical_recoveries.anonymous IS 'Privacy flag: true = anonymous recovery, false = public (default true)';
COMMENT ON COLUMN historical_recoveries.created_at IS 'Record creation timestamp';

-- ============================================================================
-- INDEXES for performance optimization
-- ============================================================================

-- Index for querying by state (common for state-specific pages)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_state
    ON historical_recoveries(state);

-- Index for querying by county (common for county-specific pages)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_county
    ON historical_recoveries(county);

-- Index for querying by date (for sorting and filtering by time)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_date
    ON historical_recoveries(date DESC);

-- Index for querying by type (received vs filing)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_type
    ON historical_recoveries(type);

-- Composite index for state + date queries (state pages with recent recoveries)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_state_date
    ON historical_recoveries(state, date DESC);

-- Composite index for county + date queries (county pages with recent recoveries)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_county_date
    ON historical_recoveries(county, date DESC);

-- Composite index for type + date queries (homepage display of recent activity)
CREATE INDEX IF NOT EXISTS idx_historical_recoveries_type_date
    ON historical_recoveries(type, date DESC);

-- ============================================================================
-- SUCCESS NOTIFICATION
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE 'historical_recoveries table created successfully!';
    RAISE NOTICE 'Schema: id, state, county, amount, type, date, anonymous, created_at';
    RAISE NOTICE 'Indexes: state, county, date DESC, type, state+date, county+date, type+date';
    RAISE NOTICE 'Constraints: Positive amount, max $1M, date range 2021-present';
    RAISE NOTICE 'Recovery types: received, filing';
    RAISE NOTICE 'Next step: Run seed script to populate with sample data';
END $$;
