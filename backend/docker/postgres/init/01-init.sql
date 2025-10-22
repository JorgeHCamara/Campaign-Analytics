-- ==========================================
-- Database Initialization Script
-- ==========================================
-- This script runs when the PostgreSQL container
-- is first created. It sets up the initial database
-- structure and optionally seeds development data.
-- ==========================================

\c ads_analytics;

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Note: TypeORM will create the tables automatically
-- when synchronize: true is set in app.module.ts
-- This script is mainly for additional setup or seeding

-- Example: Insert sample data for development
-- Uncomment the following when you want to seed data:

/*
INSERT INTO campaign (
  "campaignName",
  "date",
  "impressions",
  "clicks",
  "conversions",
  "revenue"
) VALUES
  ('Summer Sale 2025', '2025-06-01', 15000, 850, 120, 4500.00),
  ('Black Friday Campaign', '2025-11-25', 50000, 2500, 380, 18500.00),
  ('New Year Special', '2025-01-01', 25000, 1200, 200, 9500.00),
  ('Spring Collection', '2025-03-15', 18000, 950, 145, 6200.00)
ON CONFLICT DO NOTHING;
*/

-- Success message
\echo '✅ Database initialization completed successfully!'
