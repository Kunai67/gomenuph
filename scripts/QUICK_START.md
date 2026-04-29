# Quick Start: Seeding Analytics Data

## Step-by-step guide to populate your venue with realistic analytics data

### 1. Prerequisites

Make sure you have your environment variables set in `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 2. Get your Venue ID

You can find this in:
- Supabase dashboard → `venues` table
- Your admin panel URL: `/admin/[venueId]` ← this is your venue ID

### 3. Import Menu Items (if not already done)

```bash
# Using the provided menu_data.csv
npm run import-menu -- YOUR_VENUE_ID

# Or with a custom CSV
npm run import-menu -- YOUR_VENUE_ID path/to/menu.csv
```

### 4. Seed Analytics Data

```bash
# Generate 60 days of analytics (default)
npm run seed-analytics -- YOUR_VENUE_ID

# Generate 30 days of analytics
npm run seed-analytics -- YOUR_VENUE_ID 30

# Or directly with node
node scripts/seed-analytics.mjs YOUR_VENUE_ID 90
```

### 5. View Your Analytics

Navigate to: `/admin/[YOUR_VENUE_ID]/analytics`

You should now see:
- ✅ Realistic menu views, visitors, and clicks
- ✅ Charts showing trends over time
- ✅ Device breakdown (mobile/desktop/tablet)
- ✅ Popular items and categories
- ✅ Hourly heatmap with peak times

### 6. Test Date Range Filtering

Click the **7 days**, **30 days**, or **All time** buttons to see the data update across all charts and cards.

---

## Example Complete Workflow

```bash
# 1. Import menu items
npm run import-menu -- abc123-def456-ghi789

# Output: ✓ Imported 25 items across 5 categories

# 2. Generate 60 days of analytics
npm run seed-analytics -- abc123-def456-ghi789 60

# Output: ✓ Generated 60 days of data with realistic patterns

# 3. Open analytics dashboard
# Navigate to: http://localhost:3000/admin/abc123-def456-ghi789/analytics
```

---

## Troubleshooting

**Error: "No menu items found"**
- Run the menu import script first
- Verify the venue ID is correct

**Error: "Missing environment variables"**
- Check `.env.local` exists and has the required variables
- Restart your terminal/IDE after adding variables

**Data looks unrealistic**
- The script uses randomization - each run is different
- Re-run the script to generate new data
- Adjust the date range to see different patterns

---

## Next Steps

After seeding:
1. Remove or comment out the test data import in `page.tsx`
2. Uncomment the database query code
3. Test the analytics dashboard with real database queries
4. The date range filtering should work automatically
