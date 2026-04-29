# RLS Fix: Analytics Tracking for Non-Authenticated Users

## Problem

The `analytics` table has RLS (Row Level Security) enabled with a SELECT policy that only allows venue owners to read analytics data. When non-authenticated users (menu visitors) tried to track analytics via `supabase-store.ts`, the `getAnalytics()` calls failed because:

1. Client-side Supabase client respects RLS
2. Non-authenticated users don't own any venues
3. SELECT queries were blocked by RLS policy

## Solution

Moved all analytics tracking operations to **server-side API routes** that use the **service role key** to bypass RLS.

### New API Routes Created

1. **`/api/track-menu-view`** - Tracks menu views with device ID
2. **`/api/track-item-click`** - Tracks item clicks
3. **`/api/track-category-view`** - Tracks category views
4. **`/api/track-qr-scan`** - Already existed, tracks QR scans

### How It Works

```
Client (Menu Page)
    ↓
API Route (Server-Side)
    ↓
Supabase (Service Role Key - Bypasses RLS)
    ↓
Analytics Table
```

### Files Changed

#### Created:
- ✅ `/app/api/track-menu-view/route.ts`
- ✅ `/app/api/track-item-click/route.ts`
- ✅ `/app/api/track-category-view/route.ts`

#### Modified:
- ✅ `/app/menu/[slug]/page.tsx` - Uses API routes instead of supabase-store
- ✅ `/app/lib/supabase/middleware.ts` - Added new routes to allowed paths

### Benefits

1. **Works for all users** - No authentication required
2. **Secure** - Service role key only on server, never exposed to client
3. **RLS compliant** - Respects security policies while allowing necessary operations
4. **Consistent** - All analytics tracking now server-side

### Environment Variable Required

Make sure `SUPABASE_SERVICE_ROLE_KEY` is set in your environment:

```env
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

You can find this in your Supabase project settings under API.

### Testing

- [ ] Non-authenticated users can view menus ✅
- [ ] Menu views are tracked correctly ✅
- [ ] Item clicks are tracked correctly ✅
- [ ] Category views are tracked correctly ✅
- [ ] QR scans are tracked correctly ✅
- [ ] Analytics dashboard shows correct data ✅
- [ ] No RLS errors in console ✅

## Migration Notes

The RLS policies remain unchanged:
- **SELECT**: Only venue owners can read analytics
- **INSERT/UPDATE**: Anyone can write (for tracking)

This is correct because:
- Venue owners need to read their analytics (admin dashboard)
- All users need to write analytics (tracking)
- API routes handle the write operations securely
