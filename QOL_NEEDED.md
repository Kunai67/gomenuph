# ------------------ Needs improvement ------------------

## Templates & Customization

- [✅] Add cafe colors to dashboard
  - [✅] Color changes for foreground and background
  - [✅] Font changes via Google Fonts
  - [] Separate colors for chips, cards, etc.
- [✅] Grid layout system for flexible menu design
  - [✅] 12-column responsive grid
  - [✅] Preset components (Card, Image, Text)
  - [✅] Column span controls per breakpoint
  - [✅] Admin editor interface
  - [✅] Public menu renderer
  - [✅] WYSIWYG editor
  - [✅] Add "containers" element with padding and margin
    - Spans across columns and rows
    - Still able to add elements inside
  - [✅] Add "absolute" positioned container
    - Mainly for images, but allow other types as well
  - [] Add grid editor for mobile, tablet and desktop
    - Ensure responsiveness

## QOL

- [] Add assets gallery
  - Images that are separate from the image gallery and can be put on the menu

## Venue Management

- [] Add contact details and address for cafes
  - [] Possible Google Maps integration

## Others

- [] Add address and contact details on landing page footer
- [] Add "badge" on top to notify new users that the items are clickable on the menu
  - Make sure this is themed as well
  - "Click on items to see details"
- [] Update colors on analytics page charts
- [] Sort documentation

## QOL

- [] Add hotkeys
  - Adding category
  - Adding item
  - Saving item
- [] Add "Bulk Add"

# ------------------ Back Burner ------------------

## Marketing & SEO

- [] Add different emails for privacy and legal
  - [] Find inbox for different emails under same domain
- [] Create onboarding page
  - Customizable per cafe
  - Single-use onboarding code
  - Welcome to GoMenu, we're happy to have you!

## Analytics Scalability Fixes

- [] Add partitioning on analytics_hourly table
  - [] Remove analytics_hourly that are > 30 days old
  - [] Aggregate results

## Testing & Quality

- [] Test app
  - [] Manual test
  - [] Automated tests
- [] Create automated tests for RLS and database operations
- [] Create test cases for everything
  - CRUD, RLS, Authentication
- [] Create GitHub Actions
  - [] Run npm run build

## Business-side

- [] Compile studies correlating data gathering and higher profit margins
- [] Create a Canva/Google Docs template for pitching to cafes
- [] Cafe hopping!
  - Buy coffee from cafe and take a pic of the menu
  - Create custom template for the cafe
  - Create cafe venue with the template
  - Share the menu with the cafe owner/manager
  - Get feedback and pitch
- [] Answer these questions
  - Why is QR digital menu better than physical menu?
    - Always updated
    - Data-driven
      - See what menu items are getting clicks and use that for your marketing
      - Easier display reference for food items
  - Why is QR digital menu better than Facebook image?
    - Always updated
    - Data-driven
      - See what menu items are getting clicks and use that for your marketing
      - Easier display reference for food items

- [] Create qualifications for cafes to approach
- [] Compile list of local cafes
- [] Pre-qualify cafes that have higher theoretical success rate
- [] Create online pitch to get contact details
- [] Pitch for cafe partnerships
  - Pitch on non-qualified cafes for practice

- [] Create 44 Cafe menu
  - [] Copy menu pic aesthetic
  - [] Scrape images from their FB page

## Admin Dashboard

- [] Implement realtime updates
- [] Excel sheets of report to their email every month

- [] Make dashboard a dashboard
  - [] Add stats cards
  - [] Add charts
  - [] Add recent activity
  - [] Add quick actions
  - [] Add menu url
- [] Add menu on sidebar
  - [] Move current dashboard functionality to this page

## Venue Management

- [] Limit venues for free tier (currently unlimited)

## Physical Stuff

- [] Buy Acrylic display case for QR code menu (A4 size)
  - [] With GoMenuPH x Cafe branding
- [] QR code stickers (OPTIONAL)

## Ideas (OPTIONAL - Focus on online menus and do it well)

- Add simple AI background remover for images
- Food Ratings
- Staff Ratings
- Loyalty Programs
- Run your restaurant ads on your online menu
- "Landing page" for the cafe in-app
  - Cafe location in maps
  - Cafe hours
  - Cafe pics
  - "Meet the staff"
  - Blog
  - Social media links
- [] Custom template formats instead of just color changes
  - Find menu inspiration online for format
  - Note: 7 distinct templates now available with different layouts/styles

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

## Marketing & SEO

- [✅] Add opengraph image
- [✅] Add robots.txt
- [✅] Add sitemap.xml
- [✅] Take site ownership on search.google.com
- [✅] Setup Google Analytics
- [✅] Test Rich Search Results on search.google.com/test/rich-results
- [✅] Test Lighthouse for performance, SEO, accessibility and best practices
- [✅] Improve lighthouse score

# ------------------ 05-08-26 ------------------

## Marketing & SEO

- [✅] Add favicon
- [✅] Add privacy policy
- [✅] Add terms of service
- [✅] Add meta tags for SEO
- [✅] Hook up contact
  - [✅] Create email/db table for contact submissions
  - [✅] Link contact form to "Get Started" buttons

# ------------------ 05-17-26 ------------------

## Marketing & SEO

- [✅] Update landing page content
  - [✅] Add images on "Fast to Update, Fast to Deliver"
  - [✅] Add great looking demo menu
  - [✅] Add sample analytics page
  - [✅] Add link to menu demo on landing page
  - [✅] Add link to analytics demo on landing page
- [✅] Get email host for domain emails
- [✅] Email template for marketing

## Others

- [✅] Add demo as call to action

# ------------------ 05-19-26 ------------------

## Dashboard functionality

- [✅] Add support for multiple pages
  - [✅] Add page button
  - [✅] Add menu_pages table
  - [✅] Update categories table
    - page_id column
  - [✅] Tab-based navigation in dashboard
  - [✅] Page management (CRUD operations)
  - [✅] Hybrid theming (venue defaults + page overrides)
    - [✅] Make default theme page picker arrows only as well (no names)
    - [✅] Change foreground and background colors (not accent colors)
    - [✅] Remove background URL
    - [✅] Remove header style
  - [✅] Public menu page navigation
  - [✅] Drag-and-drop page reordering
  - [✅] Page settings dialog

- [✅] Add preview functionality
  - [✅] Desktop view
  - [✅] Mobile view
  - [✅] Make it a separate page

## Issues

- [✅] Fix issue with fields being cleared due to non-await saving
- [✅] Do not await adding category
- [✅] Add success badges for adding things
  - [✅] Use shadcn
- [✅] Add error handling for add menu item
