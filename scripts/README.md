# Menu Import Script

This script imports menu items from a CSV file into a venue's menu_items table in Supabase.

## Prerequisites

1. Set up environment variables in `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

2. Get your venue ID from the database (you can find this in the Supabase dashboard or via the admin panel)

## Usage

### Method 1: Using npm script (recommended)

```bash
npm run import-menu <venue-id>
```

Example:
```bash
npm run import-menu 123e4567-e89b-12d3-a456-426614174000
```

### Method 2: Direct node execution

```bash
node scripts/import-menu-items.mjs <venue-id> [csv-path]
```

Example with custom CSV path:
```bash
node scripts/import-menu-items.mjs 123e4567-e89b-12d3-a456-426614174000 ./custom-menu.csv
```

If no CSV path is provided, it defaults to `menu_data.csv` in the project root.

## What the script does

1. **Parses the CSV file** - Reads menu items with categories, names, prices, and descriptions
2. **Creates/finds categories** - Automatically creates category records or uses existing ones
3. **Imports menu items** - Inserts all menu items linked to their categories
4. **Provides detailed feedback** - Shows progress and summary of the import

## CSV Format

The CSV should have the following format:

```csv
Category,Item,Price (PHP),Description
Coffee Specialties,Espresso,150,"Bold and concentrated shot of pure coffee"
Coffee Specialties,Americano,175,"Espresso diluted with hot water"
```

## Output

The script provides:
- Real-time progress updates for each item
- Summary statistics (total, successful, failed)
- Error messages for any failed imports

## Notes

- The script uses the Supabase service role key for admin access
- Categories are created automatically if they don't exist
- Existing categories with the same name are reused
- All items are set to `sold_out: false` and `popular: false` by default
- Display order is set to 0 (can be adjusted later in the admin panel)
