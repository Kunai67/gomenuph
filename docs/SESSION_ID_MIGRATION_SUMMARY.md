# Migration Summary: Session IDs → Device IDs

## Overview
Migrated from session-based tracking (30-minute expiry) to device-based tracking (permanent) for more accurate unique visitor analytics.

## Database Changes

### Migration: `20260429121045_rename_session_ids_to_device_ids.sql`
- Renamed `analytics.session_ids` → `analytics.device_ids`
- Updated column comment to reflect permanent device tracking

### Migration: `20260429114937_add_device_id_to_qr_analytics.sql`
- Added `device_id` column to `qr_scan_analytics` table
- Added index for efficient device ID lookups

## Code Changes

### 1. Types (`app/lib/types.ts`)
- ✅ `Analytics.sessionIds` → `Analytics.deviceIds`

### 2. Analytics Utils (`app/lib/analytics-utils.ts`)
- ✅ Removed `getOrCreateSessionId()` function (no longer needed)
- ✅ Using `getOrCreateDeviceId()` for all tracking

### 3. Supabase Store (`app/lib/supabase-store.ts`)
- ✅ `trackMenuView()` parameter: `sessionId` → `deviceId`
- ✅ All database reads: `row.session_ids` → `row.device_ids`
- ✅ All database writes: `session_ids` → `device_ids`
- ✅ Variable names: `allSessionIds` → `allDeviceIds`

### 4. Menu Page (`app/menu/[slug]/page.tsx`)
- ✅ Removed `getOrCreateSessionId` import
- ✅ Using `getOrCreateDeviceId()` for menu view tracking
- ✅ Same device ID used for both menu views and QR scans

### 5. Analytics Page (`app/admin/[venueId]/analytics/page.tsx`)
- ✅ Updated help text to explain device-based tracking
- ✅ Simplified to use single tracking system (no QR scan merging needed)

## Benefits

1. **Accurate Unique Visitors**: Same device = 1 visitor (not multiple sessions)
2. **WiFi-Safe**: Works correctly when multiple customers share same IP
3. **Consistent**: One tracking method for all analytics
4. **Simpler**: No need to merge data from two systems
5. **Permanent**: Device ID persists until localStorage is cleared

## How to Apply

```bash
# Run the migrations
supabase db push

# Restart dev server
npm run dev
```

## Testing Checklist

- [ ] Unique visitors count correctly on analytics page
- [ ] Same device visiting multiple times = 1 unique visitor
- [ ] QR scans tracked with device ID
- [ ] Menu views tracked with device ID
- [ ] Device breakdown shows correct counts
- [ ] No console errors related to sessionIds
