-- Drop QR scan analytics tables and related objects
-- This migration removes the QR scan tracking functionality

-- Drop indexes first
DROP INDEX IF EXISTS idx_qr_scan_analytics_venue_date;
DROP INDEX IF EXISTS idx_qr_scan_analytics_venue_hour;
DROP INDEX IF EXISTS idx_qr_scan_analytics_ip;
DROP INDEX IF EXISTS idx_qr_scan_analytics_device_id;
DROP INDEX IF EXISTS idx_qr_scan_summary_venue_date;

-- Drop triggers
DROP TRIGGER IF EXISTS update_qr_scan_summary_updated_at ON qr_scan_summary;

-- Drop tables (CASCADE will drop policies automatically)
DROP TABLE IF EXISTS qr_scan_analytics CASCADE;
DROP TABLE IF EXISTS qr_scan_summary CASCADE;
