-- Enhance analytics table with additional tracking fields
ALTER TABLE analytics 
  ADD COLUMN IF NOT EXISTS unique_visitors INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS category_views JSONB DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS device_breakdown JSONB DEFAULT '{"mobile": 0, "desktop": 0, "tablet": 0}',
  ADD COLUMN IF NOT EXISTS session_ids TEXT[] DEFAULT '{}';

-- Add index for better performance on date range queries
CREATE INDEX IF NOT EXISTS idx_analytics_venue_date ON analytics(venue_id, date DESC);

-- Create analytics_hourly table for hourly tracking (for heatmap)
CREATE TABLE IF NOT EXISTS analytics_hourly (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  hour INTEGER CHECK (hour >= 0 AND hour < 24),
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, date, hour)
);

-- Enable RLS for analytics_hourly
ALTER TABLE analytics_hourly ENABLE ROW LEVEL SECURITY;

-- RLS Policies for analytics_hourly
CREATE POLICY "Users can view hourly analytics of their venues"
  ON analytics_hourly FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = analytics_hourly.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert hourly analytics (for tracking)"
  ON analytics_hourly FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update hourly analytics (for tracking)"
  ON analytics_hourly FOR UPDATE
  USING (true);

-- Add index for hourly analytics
CREATE INDEX IF NOT EXISTS idx_analytics_hourly_venue_date ON analytics_hourly(venue_id, date DESC, hour);

-- Add trigger for updated_at
CREATE TRIGGER update_analytics_hourly_updated_at BEFORE UPDATE ON analytics_hourly
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
