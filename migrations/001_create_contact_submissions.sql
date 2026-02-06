-- Migration: Create contact_submissions table
-- Date: 2026-02-05
-- Description: Creates table for storing employer contact form submissions

-- Drop table if exists (for clean migration rollback)
-- Uncomment the line below if you need to reset the table
-- DROP TABLE IF EXISTS contact_submissions CASCADE;

-- Create custom enum type for submission status
DO $$ BEGIN
    CREATE TYPE submission_status AS ENUM (
        'pending',
        'contacted',
        'qualified',
        'closed'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
    -- Primary key
    id SERIAL PRIMARY KEY,

    -- Company information
    company_name VARCHAR(255) NOT NULL,

    -- Contact person information
    contact_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),

    -- Submission details
    requirements TEXT NOT NULL,

    -- Status tracking
    status submission_status DEFAULT 'pending',

    -- Timestamps with automatic triggers
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    -- Constraints
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT requirements_min_length CHECK (LENGTH(requirements) >= 10)
);

-- Add comments for documentation
COMMENT ON TABLE contact_submissions IS 'Stores employer contact form submissions for Riverview Assets Recovery';
COMMENT ON COLUMN contact_submissions.id IS 'Unique identifier for each submission';
COMMENT ON COLUMN contact_submissions.company_name IS 'Name of the company submitting the form';
COMMENT ON COLUMN contact_submissions.contact_name IS 'Name of the contact person';
COMMENT ON COLUMN contact_submissions.email IS 'Email address of the contact (validated format)';
COMMENT ON COLUMN contact_submissions.phone IS 'Optional phone number';
COMMENT ON COLUMN contact_submissions.requirements IS 'Hiring requirements or message content (min 10 characters)';
COMMENT ON COLUMN contact_submissions.status IS 'Current status: pending, contacted, qualified, or closed';
COMMENT ON COLUMN contact_submissions.submitted_at IS 'Timestamp when the form was submitted';
COMMENT ON COLUMN contact_submissions.created_at IS 'Record creation timestamp';
COMMENT ON COLUMN contact_submissions.updated_at IS 'Last update timestamp';

-- Create indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_contact_submissions_email
    ON contact_submissions(email);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_submitted_at
    ON contact_submissions(submitted_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status
    ON contact_submissions(status);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status_submitted_at
    ON contact_submissions(status, submitted_at DESC);

-- Composite index for admin dashboard queries (status + date)
-- This optimizes queries like "Get all pending submissions from the last 7 days"

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to call the function before each update
DROP TRIGGER IF EXISTS update_contact_submissions_updated_at ON contact_submissions;
CREATE TRIGGER update_contact_submissions_updated_at
    BEFORE UPDATE ON contact_submissions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Contact submissions table created successfully!';
    RAISE NOTICE 'Table: contact_submissions';
    RAISE NOTICE 'Indexes: email, submitted_at, status, status+submitted_at';
    RAISE NOTICE 'Triggers: Auto-update updated_at on record modification';
END $$;
