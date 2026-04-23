-- Add allergen and nutritional info fields to menu_items table
ALTER TABLE menu_items
ADD COLUMN IF NOT EXISTS allergens TEXT,
ADD COLUMN IF NOT EXISTS nutritional_info TEXT;

-- Add comments for documentation
COMMENT ON COLUMN menu_items.allergens IS 'Comma-separated list of allergens (e.g., "Dairy, Nuts, Gluten")';
COMMENT ON COLUMN menu_items.nutritional_info IS 'Optional nutritional information (e.g., "250 cal, 12g protein")';
