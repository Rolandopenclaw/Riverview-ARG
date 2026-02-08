-- Seed Script: Populate historical_recoveries table with sample data
-- Date: 2026-02-08
-- Description: Inserts 100 sample recovery records spanning 2021-2025
-- This data represents realistic surplus funds recovery cases nationwide

-- ============================================================================
-- CONFIGURATION
-- ============================================================================

-- This script generates 100 records with:
-- - Distribution across 12 states (Florida, Texas, Georgia, Alabama, North Carolina,
--   Tennessee, California, Colorado, Louisiana, Virginia, South Carolina, Ohio)
-- - Mix of 'received' and 'filing' types
-- - Realistic amounts between $5,000 and $50,000
-- - Even distribution across years 2021-2025
-- - Various counties from each state

-- ============================================================================
-- INSERT SAMPLE DATA
-- ============================================================================

-- Insert sample records (100 total)
-- Distribute evenly: 20 records per year (2021-2025)
-- Mix of types: ~60% received, ~40% filing

-- Year 2021 - 20 records
INSERT INTO historical_recoveries (state, county, amount, type, date, anonymous) VALUES
('Florida', 'Miami-Dade', 25000.00, 'received', '2021-03-15', true),
('Texas', 'Harris', 18500.00, 'received', '2021-04-22', true),
('Georgia', 'Fulton', 32200.00, 'filing', '2021-05-10', true),
('Alabama', 'Jefferson', 15000.00, 'received', '2021-06-08', true),
('North Carolina', 'Mecklenburg', 28000.00, 'received', '2021-07-12', true),
('Tennessee', 'Davidson', 21000.00, 'filing', '2021-08-19', true),
('California', 'Los Angeles', 45000.00, 'received', '2021-09-25', true),
('Colorado', 'Denver', 16500.00, 'received', '2021-10-14', true),
('Louisiana', 'East Baton Rouge', 19500.00, 'filing', '2021-11-02', true),
('Virginia', 'Fairfax', 38000.00, 'received', '2021-12-08', true),
('Florida', 'Broward', 22000.00, 'filing', '2021-02-28', true),
('Texas', 'Dallas', 29000.00, 'received', '2021-03-18', true),
('Georgia', 'Gwinnett', 17500.00, 'received', '2021-05-22', true),
('Alabama', 'Mobile', 14000.00, 'filing', '2021-06-30', true),
('North Carolina', 'Wake', 31000.00, 'received', '2021-08-15', true),
('Tennessee', 'Shelby', 23000.00, 'received', '2021-09-09', true),
('California', 'San Diego', 42000.00, 'filing', '2021-10-28', true),
('Colorado', 'El Paso', 15500.00, 'received', '2021-11-16', true),
('Louisiana', 'Jefferson', 18000.00, 'received', '2021-12-20', true),
('Virginia', 'Montgomery', 26000.00, 'filing', '2021-01-25', true);

-- Year 2022 - 20 records
INSERT INTO historical_recoveries (state, county, amount, type, date, anonymous) VALUES
('South Carolina', 'Greenville', 24000.00, 'received', '2022-01-12', true),
('Ohio', 'Cuyahoga', 33000.00, 'received', '2022-02-18', true),
('Florida', 'Palm Beach', 28000.00, 'filing', '2022-03-25', true),
('Texas', 'Tarrant', 19500.00, 'received', '2022-04-08', true),
('Georgia', 'Cobb', 21000.00, 'received', '2022-05-14', true),
('Alabama', 'Madison', 16500.00, 'filing', '2022-06-22', true),
('North Carolina', 'Guilford', 27000.00, 'received', '2022-07-30', true),
('Tennessee', 'Knox', 19000.00, 'received', '2022-08-11', true),
('California', 'Orange', 44000.00, 'filing', '2022-09-19', true),
('Colorado', 'Boulder', 22000.00, 'received', '2022-10-05', true),
('Louisiana', 'Orleans', 25000.00, 'received', '2022-11-12', true),
('Virginia', 'Prince William', 36000.00, 'filing', '2022-12-28', true),
('South Carolina', 'Richland', 20000.00, 'received', '2022-02-09', true),
('Ohio', 'Franklin', 29000.00, 'received', '2022-03-16', true),
('Florida', 'Hillsborough', 32000.00, 'received', '2022-04-23', true),
('Texas', 'Bexar', 17500.00, 'filing', '2022-05-31', true),
('Georgia', 'DeKalb', 23000.00, 'received', '2022-06-18', true),
('Alabama', 'Baldwin', 14500.00, 'received', '2022-07-25', true),
('North Carolina', 'Forsyth', 26000.00, 'filing', '2022-08-29', true),
('Tennessee', 'Hamilton', 20500.00, 'received', '2022-09-14', true);

-- Year 2023 - 20 records
INSERT INTO historical_recoveries (state, county, amount, type, date, anonymous) VALUES
('California', 'Riverside', 39000.00, 'received', '2023-01-07', true),
('Colorado', 'Larimer', 18000.00, 'received', '2023-02-14', true),
('Louisiana', 'St. Tammany', 21500.00, 'filing', '2023-03-22', true),
('Virginia', 'Loudoun', 41000.00, 'received', '2023-04-18', true),
('South Carolina', 'Charleston', 27000.00, 'received', '2023-05-26', true),
('Ohio', 'Summit', 24000.00, 'filing', '2023-06-13', true),
('Florida', 'Duval', 30000.00, 'received', '2023-07-20', true),
('Texas', 'Travis', 28500.00, 'received', '2023-08-27', true),
('Georgia', 'Chatham', 19000.00, 'received', '2023-09-10', true),
('Alabama', 'Lee', 16000.00, 'filing', '2023-10-16', true),
('North Carolina', 'Durham', 25500.00, 'received', '2023-11-05', true),
('Tennessee', 'Washington', 22000.00, 'received', '2023-12-11', true),
('California', 'Sacramento', 35000.00, 'filing', '2023-01-30', true),
('Colorado', 'Douglas', 17000.00, 'received', '2023-02-28', true),
('Louisiana', 'Lafourche', 19500.00, 'received', '2023-03-17', true),
('Virginia', 'Chesterfield', 31000.00, 'received', '2023-04-24', true),
('South Carolina', 'Lexington', 23000.00, 'filing', '2023-05-15', true),
('Ohio', 'Montgomery', 26000.00, 'received', '2023-06-21', true),
('Florida', 'Orange', 34000.00, 'received', '2023-07-28', true),
('Texas', 'Collin', 27500.00, 'received', '2023-08-19', true);

-- Year 2024 - 20 records
INSERT INTO historical_recoveries (state, county, amount, type, date, anonymous) VALUES
('Georgia', 'Henry', 20000.00, 'received', '2024-01-09', true),
('Alabama', 'Shelby', 15000.00, 'filing', '2024-02-15', true),
('North Carolina', 'Cumberland', 28000.00, 'received', '2024-03-23', true),
('Tennessee', 'Wilson', 21000.00, 'received', '2024-04-11', true),
('California', 'San Mateo', 46000.00, 'filing', '2024-05-18', true),
('Colorado', 'Adams', 18500.00, 'received', '2024-06-25', true),
('Louisiana', 'Calcasieu', 24000.00, 'received', '2024-07-31', true),
('Virginia', 'Henrico', 37000.00, 'received', '2024-08-14', true),
('South Carolina', 'Horry', 26000.00, 'filing', '2024-09-20', true),
('Ohio', 'Lucas', 22500.00, 'received', '2024-10-07', true),
('Florida', 'Pinellas', 31000.00, 'received', '2024-11-13', true),
('Texas', 'Denton', 29500.00, 'received', '2024-12-19', true),
('Georgia', 'Clayton', 17500.00, 'filing', '2024-01-22', true),
('Alabama', 'Hoover', 14000.00, 'received', '2024-02-28', true),
('North Carolina', 'Union', 27000.00, 'received', '2024-03-16', true),
('Tennessee', 'Rutherford', 23500.00, 'received', '2024-04-09', true),
('California', 'Santa Clara', 43000.00, 'filing', '2024-05-22', true),
('Colorado', 'Weld', 16500.00, 'received', '2024-06-28', true),
('Louisiana', 'Ascension', 20500.00, 'received', '2024-07-15', true),
('Virginia', 'Chesapeake', 33000.00, 'received', '2024-08-30', true);

-- Year 2025 - 20 records (most recent)
INSERT INTO historical_recoveries (state, county, amount, type, date, anonymous) VALUES
('South Carolina', 'Spartanburg', 21500.00, 'received', '2025-01-04', true),
('Ohio', 'Hamilton', 28000.00, 'received', '2025-02-10', true),
('Florida', 'Seminole', 32000.00, 'filing', '2025-03-18', true),
('Texas', 'Fort Bend', 26500.00, 'received', '2025-04-22', true),
('Georgia', 'Forsyth', 19000.00, 'received', '2025-05-14', true),
('Alabama', 'Auburn', 15500.00, 'received', '2025-06-20', true),
('North Carolina', 'Iredell', 24500.00, 'filing', '2025-07-25', true),
('Tennessee', 'Blount', 22000.00, 'received', '2025-08-11', true),
('California', 'Contra Costa', 40000.00, 'received', '2025-09-16', true),
('Colorado', 'Garfield', 17500.00, 'filing', '2025-10-23', true),
('Louisiana', 'Livingston', 23500.00, 'received', '2025-11-05', true),
('Virginia', 'Alexandria', 38000.00, 'received', '2025-12-10', true),
('South Carolina', 'York', 20000.00, 'received', '2025-01-28', true),
('Ohio', 'Butler', 25000.00, 'filing', '2025-02-19', true),
('Florida', 'Lake', 29000.00, 'received', '2025-03-26', true),
('Texas', 'Williamson', 30500.00, 'received', '2025-04-17', true),
('Georgia', 'Paulding', 18000.00, 'received', '2025-05-29', true),
('Alabama', 'Tuscaloosa', 16000.00, 'received', '2025-06-24', true),
('North Carolina', 'Catawba', 27000.00, 'filing', '2025-07-30', true),
('Tennessee', 'Anderson', 23000.00, 'received', '2025-08-19', true);

-- ============================================================================
-- VERIFY DATA INSERTION
-- ============================================================================

-- Display summary of inserted data
DO $$
DECLARE
    total_count INTEGER;
    received_count INTEGER;
    filing_count INTEGER;
    year_2021_count INTEGER;
    year_2022_count INTEGER;
    year_2023_count INTEGER;
    year_2024_count INTEGER;
    year_2025_count INTEGER;
    total_amount DECIMAL(15,2);
    avg_amount DECIMAL(15,2);
BEGIN
    -- Count total records
    SELECT COUNT(*) INTO total_count FROM historical_recoveries;

    -- Count by type
    SELECT COUNT(*) INTO received_count FROM historical_recoveries WHERE type = 'received';
    SELECT COUNT(*) INTO filing_count FROM historical_recoveries WHERE type = 'filing';

    -- Count by year
    SELECT COUNT(*) INTO year_2021_count FROM historical_recoveries WHERE EXTRACT(YEAR FROM date) = 2021;
    SELECT COUNT(*) INTO year_2022_count FROM historical_recoveries WHERE EXTRACT(YEAR FROM date) = 2022;
    SELECT COUNT(*) INTO year_2023_count FROM historical_recoveries WHERE EXTRACT(YEAR FROM date) = 2023;
    SELECT COUNT(*) INTO year_2024_count FROM historical_recoveries WHERE EXTRACT(YEAR FROM date) = 2024;
    SELECT COUNT(*) INTO year_2025_count FROM historical_recoveries WHERE EXTRACT(YEAR FROM date) = 2025;

    -- Calculate total and average amounts
    SELECT SUM(amount), AVG(amount) INTO total_amount, avg_amount FROM historical_recoveries;

    -- Display summary
    RAISE NOTICE '';
    RAISE NOTICE '========================================';
    RAISE NOTICE 'HISTORICAL RECOVERIES SEED COMPLETE';
    RAISE NOTICE '========================================';
    RAISE NOTICE 'Total records inserted: %', total_count;
    RAISE NOTICE '  - Received: % (%)', received_count, ROUND((received_count::FLOAT / total_count * 100), 1);
    RAISE NOTICE '  - Filing: % (%)', filing_count, ROUND((filing_count::FLOAT / total_count * 100), 1);
    RAISE NOTICE '';
    RAISE NOTICE 'Distribution by year:';
    RAISE NOTICE '  - 2021: % records', year_2021_count;
    RAISE NOTICE '  - 2022: % records', year_2022_count;
    RAISE NOTICE '  - 2023: % records', year_2023_count;
    RAISE NOTICE '  - 2024: % records', year_2024_count;
    RAISE NOTICE '  - 2025: % records', year_2025_count;
    RAISE NOTICE '';
    RAISE NOTICE 'Amount statistics:';
    RAISE NOTICE '  - Total: $%L', total_amount;
    RAISE NOTICE '  - Average: $%L', avg_amount;
    RAISE NOTICE '  - Min: $%', (SELECT MIN(amount) FROM historical_recoveries);
    RAISE NOTICE '  - Max: $%', (SELECT MAX(amount) FROM historical_recoveries);
    RAISE NOTICE '========================================';
    RAISE NOTICE '';
END $$;

-- Display sample records (first 10, most recent first)
RAISE NOTICE 'Sample records (10 most recent):';
SELECT
    id,
    state,
    county,
    TO_CHAR(amount, 'FM$999,999.00') as amount,
    type,
    date
FROM historical_recoveries
ORDER BY date DESC
LIMIT 10;
