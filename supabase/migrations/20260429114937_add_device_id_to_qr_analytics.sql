-- Add device_id column to qr_scan_analytics for better unique visitor tracking
-- This allows tracking unique devices even when multiple users share the same IP (e.g., café WiFi)
ALTER TABLE qr_scan_analytics 
ADD COLUMN IF NOT EXISTS device_id TEXT;

-- Add index for device_id lookups
CREATE INDEX IF NOT EXISTS idx_qr_scan_analytics_device_id ON qr_scan_analytics(venue_id, device_id, scan_date);

-- Update comment
COMMENT ON COLUMN qr_scan_analytics.device_id IS 'Unique device identifier from browser localStorage for accurate visitor tracking';
COMMENT ON COLUMN qr_scan_analytics.is_unique_visitor IS 'True if first scan from this device in the last 24 hours';
