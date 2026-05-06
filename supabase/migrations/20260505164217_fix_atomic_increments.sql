-- Fix Atomic Increment Functions
-- This migration fixes the increment functions to properly handle atomic operations

-- 1. Fix increment_analytics_counter to properly handle dynamic column increments
CREATE OR REPLACE FUNCTION increment_analytics_counter(
  p_venue_id UUID,
  p_date DATE,
  p_column TEXT,
  p_amount INTEGER DEFAULT 1
) RETURNS void AS $$
DECLARE
  v_insert_sql TEXT;
  v_update_sql TEXT;
BEGIN
  -- Build dynamic SQL that sets only the target column on insert
  v_insert_sql := format(
    'INSERT INTO analytics (venue_id, date, menu_views, unique_visitors, mobile_views, desktop_views, tablet_views)
     VALUES ($1, $2, 
       CASE WHEN $3 = ''menu_views'' THEN $4 ELSE 0 END,
       CASE WHEN $3 = ''unique_visitors'' THEN $4 ELSE 0 END,
       CASE WHEN $3 = ''mobile_views'' THEN $4 ELSE 0 END,
       CASE WHEN $3 = ''desktop_views'' THEN $4 ELSE 0 END,
       CASE WHEN $3 = ''tablet_views'' THEN $4 ELSE 0 END
     )
     ON CONFLICT (venue_id, date)
     DO UPDATE SET %I = analytics.%I + $4',
    p_column, p_column
  );
  
  EXECUTE v_insert_sql USING p_venue_id, p_date, p_column, p_amount;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Create atomic increment function for analytics_hourly
CREATE OR REPLACE FUNCTION increment_hourly_views(
  p_venue_id UUID,
  p_date DATE,
  p_hour INTEGER,
  p_amount INTEGER DEFAULT 1
) RETURNS void AS $$
BEGIN
  INSERT INTO analytics_hourly (venue_id, date, hour, views)
  VALUES (p_venue_id, p_date, p_hour, p_amount)
  ON CONFLICT (venue_id, date, hour)
  DO UPDATE SET views = analytics_hourly.views + p_amount;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add comment
COMMENT ON FUNCTION increment_hourly_views IS 'Atomically increments hourly view count';
COMMENT ON FUNCTION increment_analytics_counter IS 'Atomically increments any analytics counter column';
