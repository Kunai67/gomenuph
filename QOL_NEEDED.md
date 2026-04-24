# Needs improvement

## Admin Dashboard
- [] Fix hydration errors (admin page)
- [] Add "+" button under categories to add items
- [] Add tooltips for buttons (admin page - dashboard)
- [] Add "i" icon for explaining menu items drag and drop
- [] Add warning for bulk edit (it deletes categories without warning)
- [] Add auto-save icon on dashboard for menu items
- [] Move template options (cafe name, tagline, etc.) from venue admin's dashboard page to settings page

## Templates & Customization
- [] Custom template formats instead of just color changes
    - Find menu inspiration online for format
    - Note: 7 distinct templates now available with different layouts/styles

## QR Codes
- [] Remove excess controls on QR page
    - [] Add way to export QR codes
    - [] Add way to print QR codes

## Analytics
- [] Improve analytics charts for mobile and desktop
    - [] Device Breakdown labels are not visible
    - [] Needs to be stacked on desktop instead of square

## Images & Media
- [] Add simple AI background remover for images
- [] Do not show image URL when the photo is uploaded
- [] Already uploaded image has gone missing? (check for token expiration)

## Venue Management
- [] Limit venues for free tier (currently unlimited)
- [] Add optional location details to cafes
    - [] Possible Google Maps integration
- [] Add "i" icon for explaining that venues are cafes, restaurants, etc.
    - [] Also explain that URL slugs are unique text that will be used in the link to their menu
- [] Clicking a venue card should go to that venue's admin page
- [] Add proper error for creating venue with same slug
- [] Remove default venue description
- [] Default currency is peso (₱)

## UI/UX Improvements
- [] Add proper modals
    - Admin/Dashboard/Image Upload
- [] Improve "X" button size and placement for ItemDetailModal
- [] Test app and improve UX

## Marketing & SEO
- [] Add landing page, blog, about and other pages
- [] Add pricing page with subscription plans (no payment integration yet, just contact form)
- [] Add branding to pages
- [] Add favicon
- [] Add meta tags for SEO
- [] Get email host for domain emails

## Testing & Quality
- [] Create automated tests for RLS and database operations
- [] Create test cases for everything
    - CRUD, RLS, Authentication

# Done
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