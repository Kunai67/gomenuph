-- Add template_format column to venue_settings for custom template layouts
ALTER TABLE venue_settings
  ADD COLUMN template_format TEXT DEFAULT 'default';

-- Add comment to describe the column
COMMENT ON COLUMN venue_settings.template_format IS 'Template format/layout: default, template1 (vintage coffee menu), etc.';
