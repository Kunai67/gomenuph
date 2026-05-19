-- Create menu_pages table
CREATE TABLE menu_pages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  
  -- Hybrid theming: optional overrides for venue-level theme
  use_custom_theme BOOLEAN DEFAULT FALSE,
  accent_color TEXT,
  background_image TEXT,
  header_style TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add page_id to categories table
ALTER TABLE categories
ADD COLUMN page_id UUID REFERENCES menu_pages(id) ON DELETE SET NULL;

-- Create indexes
CREATE INDEX idx_menu_pages_venue_id ON menu_pages(venue_id);
CREATE INDEX idx_menu_pages_display_order ON menu_pages(venue_id, display_order);
CREATE INDEX idx_categories_page_id ON categories(page_id);

-- Enable Row Level Security
ALTER TABLE menu_pages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for menu_pages
CREATE POLICY "Users can view menu pages of their venues"
  ON menu_pages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_pages.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view menu pages (public menus)"
  ON menu_pages FOR SELECT
  USING (true);

CREATE POLICY "Users can create menu pages for their venues"
  ON menu_pages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_pages.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update menu pages of their venues"
  ON menu_pages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_pages.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete menu pages of their venues"
  ON menu_pages FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_pages.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

-- Trigger for updated_at
CREATE TRIGGER update_menu_pages_updated_at BEFORE UPDATE ON menu_pages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create a default "Main Menu" page for all existing venues
INSERT INTO menu_pages (venue_id, name, display_order)
SELECT id, 'Main Menu', 0
FROM venues;

-- Link all existing categories to their venue's default page
UPDATE categories c
SET page_id = (
  SELECT mp.id
  FROM menu_pages mp
  WHERE mp.venue_id = c.venue_id
  AND mp.name = 'Main Menu'
  LIMIT 1
);
