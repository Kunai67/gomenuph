-- Drop redundant analytics_daily_summary table and aggregate_analytics_daily function
-- The analytics table already contains all necessary daily data (menu_views, unique_visitors, device breakdown)
-- Only item_clicks and category_views are in separate normalized tables, which can be queried directly

-- Drop the function first (depends on the table)
DROP FUNCTION IF EXISTS aggregate_analytics_daily(DATE);

-- Drop the redundant table
DROP TABLE IF EXISTS analytics_daily_summary;

-- Add comment to document why we're using the analytics table directly
COMMENT ON TABLE analytics IS 'Daily analytics data per venue. Query this table directly for historical data. Use analytics_item_clicks and analytics_category_views for detailed click/view breakdowns.';
