# Venue Management & Routing

## ✅ Implemented

### Route Structure (Slug-Based)

**Main Admin Page:** `/admin`
- Venue selector (entry point)
- Shows all user's venues
- No sidebar - clean, focused interface
- Auto-redirects to venue creation if no venues exist

**Venue-Specific Pages:** `/admin/[venueId]/...`
- `/admin/[venueId]/dashboard` - Menu management
- `/admin/[venueId]/analytics` - Analytics & insights
- `/admin/[venueId]/qr` - QR code generation
- All pages include sidebar with venue navigation

**Venue Creation:** `/admin/venue/create`
- Standalone page for creating new venues
- Auto-generates slug from venue name
- Creates default categories

### Features

#### 1. Venue Selector (`/admin`)
- **View all venues** - Lists all venues owned by the user
- **Create new venues** - Button to navigate to venue creation
- **Delete venues** - Delete button with confirmation dialog
- **View public menu** - External link icon to open menu in new tab
- **Manage venue** - Navigates to `/admin/[venueId]/dashboard`
- **Empty state** - Friendly UI when user has no venues
- **No sidebar** - Clean interface focused on venue selection

#### 2. Venue-Specific Layout (`/admin/[venueId]/layout.tsx`)
- **Sidebar navigation** - Only appears when managing a specific venue
- **Links:**
  - Dashboard
  - Analytics
  - QR Code
  - My Venues (back to selector)
- **Theme toggle** and **Logout button** in sidebar
- **Active state** highlighting for current page

#### 3. Delete Functionality
- Confirmation dialog before deletion
- Cascading delete (removes all associated data via foreign key constraints)
- Loading state during deletion
- Auto-redirects to venue creation if last venue deleted
- Error handling

#### 4. Venue Switching
- Each venue has unique URL: `/admin/[venueId]/dashboard`
- Venue context persists across navigation
- Sidebar links automatically include correct venue ID
- "My Venues" button returns to venue selector

### Database Integration
- Uses Supabase client directly for venue queries
- Leverages RLS policies for security
- Cascading deletes handled by database constraints

### New Supabase Store Method
```typescript
async getAllVenues(): Promise<Array<{
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  created_at: string;
}>>
```

## User Flow

1. **Login** → Redirected to `/admin`
2. **No venues?** → Auto-redirect to `/admin/venue/create`
3. **After creating venue** → Redirected to `/admin` (venue selector)
4. **Select venue** → Click "Manage" → `/admin/[venueId]/dashboard`
5. **Navigate** → Use sidebar to switch between Dashboard, Analytics, QR
6. **Switch venues** → Click "My Venues" → Back to `/admin`
7. **Delete venue** → Confirmation → If last venue, redirect to create

## URL Structure

```
/admin                           → Venue selector (no sidebar)
/admin/venue/create              → Create new venue
/admin/[venueId]/dashboard       → Dashboard (with sidebar)
/admin/[venueId]/analytics       → Analytics (with sidebar)
/admin/[venueId]/qr              → QR Code (with sidebar)
```

## Benefits

✅ **Clean URLs** - No query strings, uses dynamic segments
✅ **Proper separation** - Venue selector vs venue management
✅ **Contextual sidebar** - Only shows when managing a venue
✅ **Persistent context** - Venue ID in URL, not query params
✅ **Better UX** - Clear navigation hierarchy
✅ **Shareable links** - Each venue page has unique URL

## UI/UX Highlights

- **No sidebar on main admin page** - Focused venue selection
- **Sidebar only for venue pages** - Contextual navigation
- **Confirmation dialog** prevents accidental deletions
- **Loading states** for async operations
- **Error handling** with user-friendly messages
- **External link** to view public menu
- **Consistent design** with existing pages
- **Dark mode support** throughout

## Security

- RLS policies ensure users can only see/delete their own venues
- Authentication required (redirects to login if not authenticated)
- Confirmation required before deletion
- Database constraints prevent orphaned data
- Venue ID validation on all routes
