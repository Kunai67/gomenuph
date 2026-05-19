# Menu Pages User Guide

## Overview
Menu Pages allow you to organize your menu into multiple sections like "Food", "Drinks", "Desserts", etc. Each page can have its own categories and items, and optionally its own custom theme.

## Getting Started

### Viewing Your Pages
When you open your venue's dashboard, you'll see horizontal tabs at the top showing all your menu pages. By default, every venue has a "Main Menu" page.

### Adding a New Page

1. Click the **"+ Add Page"** button next to your existing page tabs
2. Enter a name for your page (e.g., "Drinks", "Desserts", "Specials")
3. Click **"Add Page"**

The new page will be created and automatically selected.

### Managing Pages

Each page tab has a settings icon (⚙️) that opens a dropdown menu with these options:

#### Rename Page
1. Click the settings icon on the page tab
2. Select **"Rename"**
3. Enter the new name
4. Click **"Rename"**

#### Page Settings
1. Click the settings icon on the page tab
2. Select **"Page Settings"**
3. Configure custom theme options (see below)
4. Click **"Save Settings"**

#### Delete Page
1. Click the settings icon on the page tab
2. Select **"Delete"**
3. Confirm the deletion

**Note:** When you delete a page, all categories on that page will be unassigned (not deleted). You can reassign them to other pages later.

### Reordering Pages

1. Click and hold the grip icon (⋮⋮) next to any page tab
2. Drag the page to your desired position
3. Release to drop

The new order is saved automatically.

## Working with Categories and Items

### Adding Categories to a Page

1. Switch to the page where you want to add a category
2. Click **"+ Add Category"**
3. Enter the category name
4. Click **"Add Category"**

The category is automatically assigned to the currently active page.

### Moving Categories Between Pages

Categories are linked to specific pages. To move a category to a different page, you'll need to:
1. Delete the category from the current page
2. Switch to the target page
3. Recreate the category

**Note:** This will preserve items if you duplicate the category first.

### Adding Items

Items are added to categories, which belong to pages. When you add an item:
1. Make sure you're on the correct page
2. Click **"+ Add Item"** (either at the top or under a specific category)
3. Select the category (only categories from the current page are shown)
4. Fill in item details
5. Click **"Add Item"**

## Page Theming (Optional)

Each page can have its own custom theme that overrides your venue's default theme.

### Enabling Custom Theme

1. Click the settings icon on the page tab
2. Select **"Page Settings"**
3. Check **"Use custom theme for this page"**
4. Configure the following options:

#### Accent Color
- Click the color picker or enter a hex code
- This color will be used for highlights and accents on this page
- Example: `#ef4444` for red

#### Background Image
- Enter a URL to a background image or pattern
- Leave empty for solid color background
- Example: `https://example.com/pattern.jpg`

#### Header Style
- Choose from: Default, Minimal, Bold, or Elegant
- This affects how the page header is displayed

### Disabling Custom Theme

1. Open **"Page Settings"**
2. Uncheck **"Use custom theme for this page"**
3. Click **"Save Settings"**

The page will now use your venue's default theme.

## Public Menu View

### How Customers See Pages

When customers view your menu:
- If you have only one page, they see it directly (no navigation)
- If you have multiple pages, they see a navigation bar with:
  - Left/right arrow buttons
  - Current page name in the center
  - Page indicator dots showing progress
- Each page shows only its categories and items

### Page Navigation

Customers can navigate between pages using:

1. **Arrow Buttons** - Click left/right arrows to switch pages
2. **Keyboard Shortcuts** - Use arrow keys (← →) on desktop
3. **Swipe Gestures** - Swipe left/right on mobile devices
4. **Category Filters** - Use category chips within each page
5. **Natural Scrolling** - Scroll through all items (no height limits)

The page indicator dots show:
- Total number of pages
- Current page position
- Active page highlighted with accent color

## Best Practices

### Page Organization

**Good page structure:**
- Food
- Drinks
- Desserts
- Specials

**Alternative structure:**
- Breakfast
- Lunch
- Dinner
- All Day

### Naming Pages

- Use clear, descriptive names
- Keep names short (1-2 words)
- Use title case (e.g., "Main Menu", not "main menu")

### Category Distribution

- Distribute categories logically across pages
- Avoid having too many categories on one page
- Consider customer browsing patterns

### Theming

- Use custom themes sparingly
- Ensure custom colors have good contrast
- Test on mobile devices
- Keep it consistent with your brand

## Tips & Tricks

### Quick Page Switching
Use the page tabs to quickly jump between different sections of your menu while editing.

### Seasonal Menus
Create separate pages for seasonal items (e.g., "Summer Specials", "Holiday Menu") and delete them when the season ends.

### Event Menus
Create temporary pages for special events or catering menus.

### Testing Changes
Always preview your menu on mobile after making changes to pages or themes.

## Troubleshooting

### Categories Not Showing
- Make sure you're on the correct page
- Check that the category has a `page_id` assigned
- Try refreshing the page

### Items Missing
- Verify the item's category is on the current page
- Check that the category hasn't been deleted
- Ensure the item wasn't accidentally deleted

### Page Won't Delete
- You cannot delete your last remaining page
- Make sure you have at least 2 pages before deleting one

### Custom Theme Not Applying
- Ensure "Use custom theme" is checked
- Verify the color codes are valid hex values
- Check that background image URLs are accessible
- Try clearing your browser cache

## Keyboard Shortcuts

Currently, there are no keyboard shortcuts for page management. This may be added in a future update.

## Mobile Considerations

- Page tabs scroll horizontally on mobile
- Drag-and-drop works with touch gestures
- All dialogs are mobile-responsive
- Test your menu on actual mobile devices

## Need Help?

If you encounter issues or have questions:
1. Check this guide first
2. Try refreshing the page
3. Contact support with specific details about the issue
