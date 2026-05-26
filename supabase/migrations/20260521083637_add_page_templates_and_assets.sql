-- Add page template fields to menu_pages table
ALTER TABLE menu_pages
ADD COLUMN page_template TEXT,
ADD COLUMN template_assets JSONB DEFAULT '[]'::jsonb;

-- Create page_assets table for managing uploaded images
CREATE TABLE page_assets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_page_assets_venue_id ON page_assets(venue_id);
CREATE INDEX idx_page_assets_created_at ON page_assets(venue_id, created_at DESC);

-- Enable Row Level Security
ALTER TABLE page_assets ENABLE ROW LEVEL SECURITY;

-- RLS Policies for page_assets
CREATE POLICY "Users can view assets of their venues"
  ON page_assets FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = page_assets.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can create assets for their venues"
  ON page_assets FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = page_assets.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update assets of their venues"
  ON page_assets FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = page_assets.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete assets of their venues"
  ON page_assets FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = page_assets.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

-- Trigger for updated_at
CREATE TRIGGER update_page_assets_updated_at BEFORE UPDATE ON page_assets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Add comment for documentation
COMMENT ON TABLE page_assets IS 'Stores uploaded images and assets for page templates';
COMMENT ON COLUMN menu_pages.page_template IS 'Template identifier (e.g., template6, template1)';
COMMENT ON COLUMN menu_pages.template_assets IS 'JSON array of asset configurations for the template';
