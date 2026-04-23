-- Add new template options and customization fields to venue_settings
ALTER TABLE venue_settings
  ADD COLUMN primary_color TEXT DEFAULT '#000000',
  ADD COLUMN accent_color TEXT DEFAULT '#ef4444',
  ADD COLUMN font_family TEXT DEFAULT 'Inter',
  ADD COLUMN layout_style TEXT DEFAULT 'list';

-- Update template column to support new templates
-- Note: Existing 'basic', 'modern', 'warm' templates remain valid
COMMENT ON COLUMN venue_settings.template IS 'Template options: basic, modern, warm, elegant, vibrant, minimalist, rustic';
COMMENT ON COLUMN venue_settings.primary_color IS 'Primary color for template customization (hex format)';
COMMENT ON COLUMN venue_settings.accent_color IS 'Accent color for template customization (hex format)';
COMMENT ON COLUMN venue_settings.font_family IS 'Font family: Inter, Playfair Display, Roboto, Lora, Montserrat';
COMMENT ON COLUMN venue_settings.layout_style IS 'Layout style: list or grid';
