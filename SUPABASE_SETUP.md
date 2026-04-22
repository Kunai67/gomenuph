# Supabase Setup Guide

## Prerequisites
- Supabase project created
- Environment variables set in `.env.local`

## Running Migrations

### Option 1: Using Supabase CLI (Recommended for local development)
```bash
# Link to your Supabase project
npx supabase link --project-ref your-project-ref

# Push migrations to Supabase
npx supabase db push
```

### Option 2: Manual SQL Execution (For production)
1. Go to your Supabase Dashboard
2. Navigate to SQL Editor
3. Copy the contents of `supabase/migrations/20260421165514_create_initial_schema.sql`
4. Paste and run the SQL in the editor

## Verify Setup

After running migrations, verify the following tables exist:
- `profiles`
- `venues`
- `categories`
- `menu_items`
- `venue_settings`
- `analytics`

## Authentication Configuration

1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Set **Site URL**: `http://localhost:3000` (development) or your production URL
3. Add **Redirect URLs**:
   - `http://localhost:3000/auth/callback`
   - Your production URL + `/auth/callback`

## Email Templates (Optional)

Configure email templates in Supabase Dashboard → Authentication → Email Templates:
- Confirm signup
- Reset password
- Magic link

## Testing

1. Start your development server: `npm run dev`
2. Navigate to `/auth/signup` to create an account
3. Check your email for verification
4. After verification, log in at `/auth/login`
5. You should be redirected to `/admin`

## First Venue Creation

After logging in for the first time, you'll need to create a venue. The system will automatically create default categories for you.

## Troubleshooting

### "relation does not exist" error
- Make sure you've run the migrations
- Check that you're connected to the correct Supabase project

### Email not sending
- Check Supabase Dashboard → Authentication → Email Templates
- Verify SMTP settings if using custom email provider

### Authentication not working
- Verify environment variables are set correctly
- Check that redirect URLs are configured in Supabase Dashboard
- Clear browser cookies and try again
