-- Analytics Scalability Refactor
-- This migration separates JSONB fields and arrays into normalized tables for better scalability

-- 1. Create analytics_device_ids table to replace device_ids array
CREATE TABLE IF NOT EXISTS analytics_device_ids (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  device_id TEXT NOT NULL,
  first_seen DATE DEFAULT CURRENT_DATE,
  last_seen DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, device_id)
);

CREATE INDEX IF NOT EXISTS idx_analytics_device_ids_venue ON analytics_device_ids(venue_id);
CREATE INDEX IF NOT EXISTS idx_analytics_device_ids_device ON analytics_device_ids(device_id);
CREATE INDEX IF NOT EXISTS idx_analytics_device_ids_last_seen ON analytics_device_ids(venue_id, last_seen DESC);

-- Enable RLS
ALTER TABLE analytics_device_ids ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view device IDs of their venues"
  ON analytics_device_ids FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = analytics_device_ids.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert device IDs (for tracking)"
  ON analytics_device_ids FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update device IDs (for tracking)"
  ON analytics_device_ids FOR UPDATE
  USING (true);

-- 2. Create analytics_item_clicks table to replace item_clicks JSONB
CREATE TABLE IF NOT EXISTS analytics_item_clicks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, item_id, date)
);

CREATE INDEX IF NOT EXISTS idx_analytics_item_clicks_venue_date ON analytics_item_clicks(venue_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_item_clicks_item ON analytics_item_clicks(item_id);

-- Enable RLS
ALTER TABLE analytics_item_clicks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view item clicks of their venues"
  ON analytics_item_clicks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = analytics_item_clicks.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert item clicks (for tracking)"
  ON analytics_item_clicks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update item clicks (for tracking)"
  ON analytics_item_clicks FOR UPDATE
  USING (true);

-- 3. Create analytics_category_views table to replace category_views JSONB
CREATE TABLE IF NOT EXISTS analytics_category_views (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, category_id, date)
);

CREATE INDEX IF NOT EXISTS idx_analytics_category_views_venue_date ON analytics_category_views(venue_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_category_views_category ON analytics_category_views(category_id);

-- Enable RLS
ALTER TABLE analytics_category_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view category views of their venues"
  ON analytics_category_views FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = analytics_category_views.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert category views (for tracking)"
  ON analytics_category_views FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update category views (for tracking)"
  ON analytics_category_views FOR UPDATE
  USING (true);

-- 4. Add new columns to analytics table (before dropping device_breakdown)
ALTER TABLE analytics 
  ADD COLUMN IF NOT EXISTS mobile_views INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS desktop_views INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS tablet_views INTEGER DEFAULT 0;

-- 5. Create analytics_daily_summary table for aggregated data
CREATE TABLE IF NOT EXISTS analytics_daily_summary (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  menu_views INTEGER DEFAULT 0,
  unique_visitors INTEGER DEFAULT 0,
  mobile_views INTEGER DEFAULT 0,
  desktop_views INTEGER DEFAULT 0,
  tablet_views INTEGER DEFAULT 0,
  total_item_clicks INTEGER DEFAULT 0,
  total_category_views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, date)
);

CREATE INDEX IF NOT EXISTS idx_analytics_daily_summary_venue_date ON analytics_daily_summary(venue_id, date DESC);

-- Enable RLS
ALTER TABLE analytics_daily_summary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view daily summary of their venues"
  ON analytics_daily_summary FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = analytics_daily_summary.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert daily summary (for aggregation)"
  ON analytics_daily_summary FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update daily summary (for aggregation)"
  ON analytics_daily_summary FOR UPDATE
  USING (true);

-- 6. Add triggers for updated_at columns
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_analytics_device_ids_updated_at ON analytics_device_ids;
CREATE TRIGGER update_analytics_device_ids_updated_at 
  BEFORE UPDATE ON analytics_device_ids
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_analytics_item_clicks_updated_at ON analytics_item_clicks;
CREATE TRIGGER update_analytics_item_clicks_updated_at 
  BEFORE UPDATE ON analytics_item_clicks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_analytics_category_views_updated_at ON analytics_category_views;
CREATE TRIGGER update_analytics_category_views_updated_at 
  BEFORE UPDATE ON analytics_category_views
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_analytics_daily_summary_updated_at ON analytics_daily_summary;
CREATE TRIGGER update_analytics_daily_summary_updated_at 
  BEFORE UPDATE ON analytics_daily_summary
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 7. Migrate existing data from analytics table to new tables
-- Migrate device_ids
INSERT INTO analytics_device_ids (venue_id, device_id, first_seen, last_seen)
SELECT 
  a.venue_id,
  unnest(a.device_ids) as device_id,
  a.date as first_seen,
  a.date as last_seen
FROM analytics a
WHERE a.device_ids IS NOT NULL AND array_length(a.device_ids, 1) > 0
ON CONFLICT (venue_id, device_id) 
DO UPDATE SET 
  last_seen = GREATEST(analytics_device_ids.last_seen, EXCLUDED.last_seen),
  first_seen = LEAST(analytics_device_ids.first_seen, EXCLUDED.first_seen);

-- Migrate item_clicks
INSERT INTO analytics_item_clicks (venue_id, item_id, date, clicks)
SELECT 
  a.venue_id,
  (jsonb_each(a.item_clicks)).key::uuid as item_id,
  a.date,
  ((jsonb_each(a.item_clicks)).value)::text::integer as clicks
FROM analytics a
WHERE a.item_clicks IS NOT NULL AND jsonb_typeof(a.item_clicks) = 'object'
ON CONFLICT (venue_id, item_id, date) 
DO UPDATE SET clicks = EXCLUDED.clicks;

-- Migrate category_views
INSERT INTO analytics_category_views (venue_id, category_id, date, views)
SELECT 
  a.venue_id,
  (jsonb_each(a.category_views)).key::uuid as category_id,
  a.date,
  ((jsonb_each(a.category_views)).value)::text::integer as views
FROM analytics a
WHERE a.category_views IS NOT NULL AND jsonb_typeof(a.category_views) = 'object'
ON CONFLICT (venue_id, category_id, date) 
DO UPDATE SET views = EXCLUDED.views;

-- Migrate device_breakdown to separate columns
UPDATE analytics
SET 
  mobile_views = COALESCE((device_breakdown->>'mobile')::integer, 0),
  desktop_views = COALESCE((device_breakdown->>'desktop')::integer, 0),
  tablet_views = COALESCE((device_breakdown->>'tablet')::integer, 0)
WHERE device_breakdown IS NOT NULL;

-- 8. Create function to get unique visitors count for a date range
CREATE OR REPLACE FUNCTION get_unique_visitors_count(
  p_venue_id UUID,
  p_start_date DATE,
  p_end_date DATE
) RETURNS INTEGER AS $$
BEGIN
  RETURN (
    SELECT COUNT(DISTINCT device_id)
    FROM analytics_device_ids
    WHERE venue_id = p_venue_id
      AND last_seen >= p_start_date
      AND first_seen <= p_end_date
  );
END;
$$ LANGUAGE plpgsql;

-- 9. Create RPC function for atomic counter increments
CREATE OR REPLACE FUNCTION increment_analytics_counter(
  p_venue_id UUID,
  p_date DATE,
  p_column TEXT,
  p_amount INTEGER DEFAULT 1
) RETURNS void AS $$
BEGIN
  -- Dynamically increment the specified column
  EXECUTE format(
    'INSERT INTO analytics (venue_id, date, menu_views, unique_visitors, mobile_views, desktop_views, tablet_views, %I)
     VALUES ($1, $2, 0, 0, 0, 0, 0, $3)
     ON CONFLICT (venue_id, date)
     DO UPDATE SET %I = analytics.%I + $3',
    p_column, p_column, p_column
  ) USING p_venue_id, p_date, p_amount;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create RPC function for atomic item click increments
CREATE OR REPLACE FUNCTION increment_item_clicks(
  p_venue_id UUID,
  p_item_id UUID,
  p_date DATE,
  p_amount INTEGER DEFAULT 1
) RETURNS void AS $$
BEGIN
  INSERT INTO analytics_item_clicks (venue_id, item_id, date, clicks)
  VALUES (p_venue_id, p_item_id, p_date, p_amount)
  ON CONFLICT (venue_id, item_id, date)
  DO UPDATE SET clicks = analytics_item_clicks.clicks + p_amount;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create RPC function for atomic category view increments
CREATE OR REPLACE FUNCTION increment_category_views(
  p_venue_id UUID,
  p_category_id UUID,
  p_date DATE,
  p_amount INTEGER DEFAULT 1
) RETURNS void AS $$
BEGIN
  INSERT INTO analytics_category_views (venue_id, category_id, date, views)
  VALUES (p_venue_id, p_category_id, p_date, p_amount)
  ON CONFLICT (venue_id, category_id, date)
  DO UPDATE SET views = analytics_category_views.views + p_amount;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 10. Create RPC function to get unique visitors grouped by date
CREATE OR REPLACE FUNCTION get_unique_visitors_by_date_range(
  p_venue_id UUID,
  p_start_date DATE,
  p_end_date DATE
) RETURNS TABLE(date DATE, count BIGINT) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    d.date,
    COUNT(DISTINCT aid.device_id)::BIGINT as count
  FROM generate_series(p_start_date, p_end_date, '1 day'::interval) AS d(date)
  LEFT JOIN analytics_device_ids aid ON 
    aid.venue_id = p_venue_id
    AND aid.last_seen >= d.date::date
    AND aid.first_seen <= d.date::date
  GROUP BY d.date
  ORDER BY d.date;
END;
$$ LANGUAGE plpgsql;

-- 11. Create function to aggregate analytics daily (for cron job)
CREATE OR REPLACE FUNCTION aggregate_analytics_daily(p_date DATE DEFAULT CURRENT_DATE - INTERVAL '1 day')
RETURNS void AS $$
DECLARE
  v_venue RECORD;
BEGIN
  FOR v_venue IN SELECT DISTINCT id FROM venues LOOP
    INSERT INTO analytics_daily_summary (
      venue_id,
      date,
      menu_views,
      unique_visitors,
      mobile_views,
      desktop_views,
      tablet_views,
      total_item_clicks,
      total_category_views
    )
    SELECT
      v_venue.id,
      p_date,
      COALESCE(a.menu_views, 0),
      COALESCE(get_unique_visitors_count(v_venue.id, p_date, p_date), 0),
      COALESCE(a.mobile_views, 0),
      COALESCE(a.desktop_views, 0),
      COALESCE(a.tablet_views, 0),
      COALESCE((SELECT SUM(clicks) FROM analytics_item_clicks WHERE venue_id = v_venue.id AND date = p_date), 0),
      COALESCE((SELECT SUM(views) FROM analytics_category_views WHERE venue_id = v_venue.id AND date = p_date), 0)
    FROM analytics a
    WHERE a.venue_id = v_venue.id AND a.date = p_date
    ON CONFLICT (venue_id, date)
    DO UPDATE SET
      menu_views = EXCLUDED.menu_views,
      unique_visitors = EXCLUDED.unique_visitors,
      mobile_views = EXCLUDED.mobile_views,
      desktop_views = EXCLUDED.desktop_views,
      tablet_views = EXCLUDED.tablet_views,
      total_item_clicks = EXCLUDED.total_item_clicks,
      total_category_views = EXCLUDED.total_category_views;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- 12. Drop old columns from analytics table (after data migration)
ALTER TABLE analytics 
  DROP COLUMN IF EXISTS device_ids,
  DROP COLUMN IF EXISTS item_clicks,
  DROP COLUMN IF EXISTS category_views,
  DROP COLUMN IF EXISTS device_breakdown;

-- Add comments for documentation
COMMENT ON TABLE analytics_device_ids IS 'Stores unique device IDs that have viewed menus, replacing the device_ids array';
COMMENT ON TABLE analytics_item_clicks IS 'Stores item click counts per day, replacing the item_clicks JSONB';
COMMENT ON TABLE analytics_category_views IS 'Stores category view counts per day, replacing the category_views JSONB';
COMMENT ON TABLE analytics_daily_summary IS 'Pre-aggregated daily analytics for faster queries';
COMMENT ON COLUMN analytics.mobile_views IS 'Number of views from mobile devices';
COMMENT ON COLUMN analytics.desktop_views IS 'Number of views from desktop devices';
COMMENT ON COLUMN analytics.tablet_views IS 'Number of views from tablet devices';
