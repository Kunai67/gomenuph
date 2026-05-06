# ------------------ Needs improvement ------------------

## UI/UX Improvements

- [] Test app and improve UX
  - [] Manual test
  - [] Automated tests

## Analytics Scalability Fixes

- [✅] Aggregate analytics daily into a new table
  - [] Add cron job on Supabase Dashboard to aggregate analytics (12:01am daily)
  - [] Test functionality
- [] Add partitioning on analytics_hourly table
  - [] Remove analytics_hourly that are > 30 days old
  - [] Aggregate results

## Others

- [] Check for other scalability issues

## Business-side

- [] Compile studies correlating data gathering and higher profit margins
- [] Create a Canva/Google Docs template for pitching to cafes
- [] Cafe hopping!
  - Buy coffee from cafe and take a pic of the menu
  - Create custom template for the cafe
  - Create cafe venue with the template
  - Share the menu with the cafe owner/manager
  - Get feedback and pitch

# ------------- AFTER MVP ------------------

## Templates & Customization

- [] Custom template formats instead of just color changes
  - Find menu inspiration online for format
  - Note: 7 distinct templates now available with different layouts/styles
- [] Update template preview
- [] Update template column that is written to
- [] Add assets gallery
  - Images that are separate from the image gallery and can be put on the menu

## Marketing & SEO

- [] Update landing page content
  - [] Add mobile views
- [] Create sample demo

## Admin Dashboard

- [] Implement realtime updates

## Menu

- [] Make supabase updates grouped (per 3 sec intervals?)

## Images & Media

- [] Add simple AI background remover for images

## Venue Management

- [] Limit venues for free tier (currently unlimited)
- [] Add optional location details to cafes
  - [] Possible Google Maps integration

## Marketing & SEO

- [] Add meta tags for SEO
- [] Get email host for domain emails

## Testing & Quality

- [] Create automated tests for RLS and database operations
- [] Create test cases for everything
  - CRUD, RLS, Authentication

## Others

- [] Update colors on analytics page charts
- [] Add possible "tutorial" for new menu viewers
  - To click on items to see details
- [] Sort documentation

# ------------------ Done ------------------

## Authentication & Security

- [✅] Add way to view passwords - Password visibility toggle added to all auth pages
- [✅] Reset password works even for non-existent emails (should show error) - Email validation added before sending reset link
- [✅] Better password requirements (currently just 6 characters) - Improved to 8 chars min with uppercase, lowercase, and number requirements
- [✅] Remove account registration for now - Signup links removed from login page (route still accessible)

## Templates

- [✅] Add preview button for template type - Templates page added to sidebar
- [✅] Add template preview - Template gallery with visual previews implemented
- [✅] Make it easier to pick templates - Template selector with images at /admin/[venueId]/templates
- [✅] My Venues on admin sidebar doesn't belong there (maybe change to a back button) - Changed to "Back to Venues" button

## Admin Dashboard

- [✅] Add "+" button under categories to add items - Added "+ Add Item" button under each category
- [✅] Add tooltips for buttons (admin page - dashboard) - Tooltips added to all action buttons
- [✅] Add warning for bulk edit (it deletes categories without warning) - Warning dialog shows item count before deleting category
- [✅] Add auto-save icon on dashboard for menu items - Auto-save indicator with spinner and success checkmark
- [✅] Move template options (cafe name, tagline, etc.) from venue admin's dashboard page to settings page - Template customization moved to Settings page
- [✅] Add "i" icon for explaining menu items drag and drop
  - [✅] Question mark icon with tooltip explaining drag and drop functionality
  - [✅] Explain bulk edit as well
- [✅] Fix drag and drop issue for mobile
- [✅] Improve look of checkbox for bulk edit (use shadcn)
- [✅] Make menu items instruction into a dialog
- [✅] Add tooltips to buttons for desktop
- [✅] Move other buttons to a "..." dropdown menu for mobile
  - [✅] Add titles to buttons (not just icons)

## QR Codes

- [✅] Remove excess controls on QR page
- [✅] Add way to export QR codes
- [✅] Add way to print QR codes
- [✅] Add copy button on QR code URL
- [✅] Add tabs (Settings, Analytics)
  - [✅] Tabs implemented to separate QR settings from analytics

## Analytics

- [✅] Improve analytics charts for mobile and desktop
  - [✅] Device Breakdown labels are now visible with legend sidebar
  - [✅] Charts are now stacked vertically for better readability
- [✅] Mobile responsiveness - Charts now responsive with proper breakpoints
- [✅] Add more labels/legends - Legend sidebars added to pie charts
- [✅] Add "?" icons and explain each metric and why it's important - Help icons with clickable dialogs added to all metrics with detailed explanations
- [✅] Add data labels to charts - Numbers now displayed directly on bar charts and above line chart points for easier data consumption

## Venue Management

- [✅] Clicking a venue card should go to that venue's admin page - Venue cards now clickable with proper event handling
- [✅] Add proper error for creating venue with same slug - Shows specific error message when slug is already taken
- [✅] Remove default venue description - Default tagline removed, now null by default
- [✅] Default currency is peso (₱) - Changed default currency from $ to ₱
- [✅] Add "?" icon for explaining that venues are cafes, restaurants, etc.
  - [✅] Also explain that URL slugs are unique text that will be used in the link to their menu

## UI/UX Improvements

- [✅] Improve "X" button size and placement for ItemDetailModal - Increased size to 24px and improved positioning
- [✅] Add proper modals
  - Admin/Dashboard/Image Upload

## Menu

- [✅] Slow modal opening
- [✅] Slow page load

## Images & Media

- [✅] Do not show image URL when the photo is uploaded
- [✅] Already uploaded image has gone missing? (check for token expiration)

# ------------------ 04-27-26 ------------------

## Admin Dashboard (04-27-26)

- [✅] Make bulk edit controls "float" on top of the page
- [✅] Make dragging add touch none when dragging
- [✅] Improve "transition" after applying bulk edit (current implementation is not "seamless")
- [✅] Fix hydration errors (admin page)
  - [✅] Button under button hydration error
- [✅] Mobile design for venue dashboard pages
  - [✅] "Add Category" button besides the "Add Item" button
  - [✅] Navbar/sidebar
- [✅] Put add item, add category and image gallery to modals
- [✅] Uploading an image clears the form fields - Fixed by removing imageUrl from useEffect dependency array
- [✅] Add image preview for items - Enhanced image preview with aspect-video display in both add and edit dialogs

# ------------------ 04-28-26 ------------------

## Images & Media (04-28-26)

- [✅] Add storage bucket for cafe logos
- [✅] Add way to upload cafe logo on settings
- [✅] For products without images, use cafe logo instead of "No Image" placeholder
- [✅] QR png and svg download not including cafe logo
  - Maybe remove svg download? Use one download button instead

## Marketing & SEO (04-28-26)

- [✅] Website name would be gomenu.ph
- [✅] Main colors would be dark green and white
- [✅] Add landing page and other relevant pages
- [✅] Add blog
  - [✅] Add blog table on supabase
  - [✅] Add blog creation page
- [✅] Add pricing page with subscription plans (no payment integration yet, just contact form)
- [✅] Add branding to pages
- [✅] Add favicon
- [✅] Create logo
- [✅] Add logo to pages
- [✅] Update pricing page
  - [✅] Remove prices
  - [✅] Add contact form
- [✅] Add blog posts
- [✅] Test blog functionality

# ------------------ 04-29-26 ------------------

## Deployment (04-29-26)

- [✅] Create GitHub repo
- [✅] Connect to Vercel
- [✅] Remove blog admin pages
  - /admin/blog
  - /api/blog/[id] (put, delete)
  - /api/blog (get, post)
- [✅] Add .env.local to Vercel
- [✅] Add A name to domain
- [✅] Deploy to Vercel
- [✅] Test deployment
- [✅] Get mobile screenshots
- [✅] Add mobile screenshots to landing page
- [✅] Setup Resend for email notifications

# ------------------ 05-06-26 ------------------

## Analytics Scalability Fixes (05-06-26)

- [✅] Move analytics.device_ids to a separate table
- [✅] Move analytics.item_clicks to a separate table
- [✅] Move analytics.category_views to a separate table
- [✅] Separate analytics.device_breakdown into separate columns
- [✅] Implement atomic db operations
  - [✅] analytics.menu_views
  - [✅] analytics.unique_visitors
  - [✅] analytics.mobile_views
  - [✅] analytics.desktop_views
  - [✅] analytics.tablet_views
- [✅] Add "Today" button on analytics page
- [✅] Batch events server-side to avoid excess db calls

## QR Analytics (05-06-26)

- [✅] Check QR for analytics
  - [✅] If there are still analytics, delete it/clean up

## UI/UX Improvements (05-06-26)

- [✅] Add sample data for analytics
  - [✅] Test 7d, 30d and all time
- [✅] Test data gathering
  - [✅] Check if IP is remembered and saved
- [✅] Fix "?" content for analytics page
  - [✅] Make it more friendly and not AI-coded
