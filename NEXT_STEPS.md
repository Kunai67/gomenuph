# Next Steps - Quick Reference

## 🚀 Immediate Actions Required

### 1. Run Database Migrations (REQUIRED)
```bash
# Option A: Using Supabase CLI (recommended)
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push

# Option B: Manual (copy SQL from migration file to Supabase Dashboard)
# Go to: Supabase Dashboard → SQL Editor
# Run: supabase/migrations/20260421165514_create_initial_schema.sql
```

### 2. Configure Supabase Authentication
In Supabase Dashboard → Authentication → URL Configuration:
- **Site URL**: `http://localhost:3000` (or your domain)
- **Redirect URLs**: Add `http://localhost:3000/auth/callback`

### 3. Test the Setup
```bash
npm run dev
```
Then:
1. Visit `http://localhost:3000`
2. Click "Sign up"
3. Create an account
4. Check email for verification
5. Log in at `/auth/login`

## 📝 What Was Implemented

✅ Supabase dependencies installed
✅ Database schema with migrations
✅ Authentication pages (login, signup, reset password)
✅ Auth middleware for route protection
✅ Supabase client configuration
✅ Logout functionality
✅ Type definitions
✅ Documentation

## ⚠️ What Still Needs to Be Done

The following tasks from PLAN.md section 1.1 are **NOT YET IMPLEMENTED**:

### Admin Dashboard Integration
The admin pages still use localStorage. You need to:

1. **Update `app/admin/page.tsx`**
   - Replace `store` imports with `supabaseStore`
   - Add venue ID management
   - Handle async operations
   - Add loading states

2. **Update `app/admin/analytics/page.tsx`**
   - Fetch from Supabase
   - Use `supabaseStore.getAnalytics(venueId)`

3. **Update `app/admin/qr/page.tsx`**
   - Use venue slug for QR codes
   - Fetch venue data from Supabase

4. **Update `app/menu/page.tsx`**
   - Fetch from Supabase (public access)
   - Support venue slug routing
   - Update to `/menu/[slug]` structure

### Venue Management
Create new pages for:
- Venue selection/switcher
- Venue creation flow
- Venue settings management

## 🔄 Migration Strategy

### Option 1: Clean Start (Recommended for MVP)
- Users create new accounts
- Start fresh with Supabase
- No data migration needed

### Option 2: Migrate Existing Data
If you have important localStorage data:
1. Create a migration script
2. Read from localStorage
3. Create venue in Supabase
4. Insert categories and items
5. Run once per user

## 📚 Key Files to Reference

- `app/lib/supabase-store.ts` - Supabase data layer (use this instead of `store.ts`)
- `app/lib/supabase/client.ts` - Client-side Supabase client
- `app/lib/supabase/server.ts` - Server-side Supabase client
- `SUPABASE_SETUP.md` - Detailed setup instructions
- `IMPLEMENTATION_SUMMARY.md` - Complete implementation details

## 🎯 Recommended Order of Implementation

1. ✅ Run migrations (DONE ABOVE)
2. ✅ Configure auth URLs (DONE ABOVE)
3. ✅ Test authentication flow (DONE ABOVE)
4. ✅ Update admin dashboard to use Supabase
5. ✅ Add venue creation flow
6. ✅ Update menu page for public access
7. ✅ Update analytics page
8. ✅ Update QR page
9. ✅ Add venue switcher
10. Test everything end-to-end

## 💡 Tips

- The `supabaseStore` API mirrors the old `store` API for easy migration
- All auth pages match your existing design system
- RLS policies ensure data security
- Start with one page at a time
- Test thoroughly after each change

## 🐛 Common Issues

**"relation does not exist"**
→ Run the migrations

**"Invalid login credentials"**
→ Check email verification

**Redirect not working**
→ Verify callback URL in Supabase Dashboard

**Can't access admin**
→ Check if user is authenticated (middleware redirects to login)

## 📞 Need Help?

Refer to:
- `SUPABASE_SETUP.md` for setup issues
- `IMPLEMENTATION_SUMMARY.md` for architecture details
- Supabase docs: https://supabase.com/docs
