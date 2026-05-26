-- Update menu_pages table to use foreground/background colors instead of accent/background_image
-- Remove background_image and header_style columns
-- Add foreground_color and background_color columns

ALTER TABLE menu_pages
DROP COLUMN IF EXISTS accent_color,
DROP COLUMN IF EXISTS background_image,
DROP COLUMN IF EXISTS header_style;

ALTER TABLE menu_pages
ADD COLUMN foreground_color TEXT,
ADD COLUMN background_color TEXT;
