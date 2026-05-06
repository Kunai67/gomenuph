# Scripts

This directory contains utility scripts for managing venue data in Supabase.

## Menu Import Script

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

---

## Analytics Seed Script

This script generates realistic analytics data for testing and development purposes. It creates daily and hourly analytics records spanning a configurable number of days.

### Prerequisites

Same as Menu Import Script:
1. Environment variables in `.env.local`
2. Venue ID from the database
3. **Important**: The venue must have menu items and categories already created (use the menu import script first)

### Usage

```bash
npm run seed-analytics -- <venue-id> [days]
```

Or directly:
```bash
node scripts/seed-analytics.mjs <venue-id> [days]
```

Examples:
```bash
# Generate 60 days of analytics (default)
node scripts/seed-analytics.mjs 123e4567-e89b-12d3-a456-426614174000

# Generate 30 days of analytics
node scripts/seed-analytics.mjs 123e4567-e89b-12d3-a456-426614174000 30

# Generate 90 days of analytics
node scripts/seed-analytics.mjs 123e4567-e89b-12d3-a456-426614174000 90
```

### What the script generates

For each day, it creates:

1. **Daily Analytics** (`analytics` table):
   - Menu views (150-350 per day, higher on weekends)
   - Unique visitors (60-85% of menu views)
   - Item clicks (distributed across all menu items, weighted by popularity)
   - Category views (distributed across all categories)
   - Device breakdown (70-85% mobile, 10-20% desktop, rest tablet)

2. **Hourly Analytics** (`analytics_hourly` table):
   - 24 hourly records per day
   - Peak hours: 11am-1pm and 6pm-8pm (8-12% of daily views)
   - Low hours: 12am-5am (0-2% of daily views)
   - Regular hours: remaining times (3-6% of daily views)

### Data Characteristics

- **Realistic patterns**: Higher traffic on weekends, peak lunch/dinner hours
- **Randomization**: Each run generates different but realistic data
- **Item popularity**: Top items get more clicks, following a power law distribution
- **Device distribution**: Mobile-first (matches real restaurant menu usage)
- **Upsert behavior**: Re-running the script updates existing data for the same dates

### Output

The script provides:
- Real-time progress for each day
- Summary statistics (date range, success/failure counts)
- Menu items and categories being tracked

### Notes

- Days parameter must be between 1 and 365
- Data is generated backwards from today
- Uses `upsert` so it's safe to re-run
- Requires existing menu items and categories
- Perfect for testing the analytics dashboard with realistic data
