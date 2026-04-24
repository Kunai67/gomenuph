-- Create QR scan analytics table for tracking QR code scans
CREATE TABLE IF NOT EXISTS qr_scan_analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  scan_date DATE DEFAULT CURRENT_DATE,
  scan_hour INTEGER CHECK (scan_hour >= 0 AND scan_hour < 24),
  visitor_ip TEXT,
  is_unique_visitor BOOLEAN DEFAULT true,
  user_agent TEXT,
  device_type TEXT CHECK (device_type IN ('mobile', 'desktop', 'tablet')),
  referrer TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add comment for documentation
COMMENT ON TABLE qr_scan_analytics IS 'Tracks QR code scans with visitor information for analytics';
COMMENT ON COLUMN qr_scan_analytics.visitor_ip IS 'Hashed IP address for privacy (not stored in plain text)';
COMMENT ON COLUMN qr_scan_analytics.is_unique_visitor IS 'True if first scan from this IP in the last 24 hours';

-- Enable RLS for qr_scan_analytics
ALTER TABLE qr_scan_analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for qr_scan_analytics
CREATE POLICY "Users can view QR scan analytics of their venues"
  ON qr_scan_analytics FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = qr_scan_analytics.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert QR scan analytics (for tracking)"
  ON qr_scan_analytics FOR INSERT
  WITH CHECK (true);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_qr_scan_analytics_venue_date ON qr_scan_analytics(venue_id, scan_date DESC);
CREATE INDEX IF NOT EXISTS idx_qr_scan_analytics_venue_hour ON qr_scan_analytics(venue_id, scan_date, scan_hour);
CREATE INDEX IF NOT EXISTS idx_qr_scan_analytics_ip ON qr_scan_analytics(visitor_ip, scan_date);

-- Create aggregated QR scan summary table for faster queries
CREATE TABLE IF NOT EXISTS qr_scan_summary (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  total_scans INTEGER DEFAULT 0,
  unique_visitors INTEGER DEFAULT 0,
  mobile_scans INTEGER DEFAULT 0,
  desktop_scans INTEGER DEFAULT 0,
  tablet_scans INTEGER DEFAULT 0,
  hourly_breakdown JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, date)
);

-- Enable RLS for qr_scan_summary
ALTER TABLE qr_scan_summary ENABLE ROW LEVEL SECURITY;

-- RLS Policies for qr_scan_summary
CREATE POLICY "Users can view QR scan summary of their venues"
  ON qr_scan_summary FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = qr_scan_summary.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert QR scan summary (for tracking)"
  ON qr_scan_summary FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update QR scan summary (for tracking)"
  ON qr_scan_summary FOR UPDATE
  USING (true);

-- Add index for qr_scan_summary
CREATE INDEX IF NOT EXISTS idx_qr_scan_summary_venue_date ON qr_scan_summary(venue_id, date DESC);

-- Add trigger for updated_at
CREATE TRIGGER update_qr_scan_summary_updated_at BEFORE UPDATE ON qr_scan_summary
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
