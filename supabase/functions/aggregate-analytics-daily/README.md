# Analytics Daily Aggregation Edge Function

This Edge Function aggregates analytics data daily for better performance and historical tracking.

## Setup

### 1. Deploy the Edge Function

```bash
supabase functions deploy aggregate-analytics-daily
```

### 2. Set up Cron Job (via Supabase Dashboard or pg_cron)

#### Option A: Using Supabase Dashboard (Recommended)
1. Go to your Supabase project dashboard
2. Navigate to Database > Extensions
3. Enable the `pg_cron` extension
4. Go to Database > SQL Editor
5. Run the following SQL:

```sql
-- Schedule the function to run daily at 12:01 AM UTC
SELECT cron.schedule(
  'aggregate-analytics-daily',
  '1 0 * * *',
  $$
  SELECT
    net.http_post(
      url:='https://YOUR_PROJECT_REF.supabase.co/functions/v1/aggregate-analytics-daily',
      headers:='{"Content-Type": "application/json", "Authorization": "Bearer YOUR_ANON_KEY"}'::jsonb
    ) as request_id;
  $$
);
```

Replace:
- `YOUR_PROJECT_REF` with your Supabase project reference
- `YOUR_ANON_KEY` with your Supabase anon key

#### Option B: Using External Cron Service (e.g., GitHub Actions, Vercel Cron)

Create a scheduled job that calls:
```
POST https://YOUR_PROJECT_REF.supabase.co/functions/v1/aggregate-analytics-daily
Authorization: Bearer YOUR_ANON_KEY
```

### 3. Verify the Cron Job

Check if the cron job is scheduled:

```sql
SELECT * FROM cron.job;
```

View cron job execution history:

```sql
SELECT * FROM cron.job_run_details ORDER BY start_time DESC LIMIT 10;
```

### 4. Manual Trigger (for testing)

You can manually trigger the aggregation:

```bash
curl -X POST 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/aggregate-analytics-daily' \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json"
```

## What it Does

The function calls the `aggregate_analytics_daily()` PostgreSQL function which:
1. Aggregates analytics data from the previous day
2. Stores it in the `analytics_daily_summary` table
3. Includes:
   - Menu views
   - Unique visitors
   - Device breakdown (mobile/desktop/tablet)
   - Total item clicks
   - Total category views

## Monitoring

Check the Edge Function logs:

```bash
supabase functions logs aggregate-analytics-daily
```

Or view them in the Supabase Dashboard under Edge Functions.
