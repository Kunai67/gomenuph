-- Rename session_ids to device_ids in analytics table for clarity
-- This reflects the change from session-based tracking (30-min expiry) to device-based tracking (permanent)

ALTER TABLE analytics 
RENAME COLUMN session_ids TO device_ids;

-- Update column comment to reflect new purpose
COMMENT ON COLUMN analytics.device_ids IS 'Array of unique device IDs that have viewed the menu (permanent device tracking, not session-based)';
