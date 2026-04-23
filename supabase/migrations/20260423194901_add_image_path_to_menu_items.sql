-- Add image_path column to track storage paths for cleanup
ALTER TABLE menu_items
ADD COLUMN IF NOT EXISTS image_path TEXT;

-- Add comment for clarity
COMMENT ON COLUMN menu_items.image_path IS 'Storage path for the image in Supabase Storage (for cleanup purposes)';
