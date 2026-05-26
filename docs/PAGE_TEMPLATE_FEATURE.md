# Page Template Feature Implementation

## Overview
Added page template functionality that allows individual pages to use custom templates (like Template6) instead of the menu-wide template. This includes an asset gallery for managing and selecting images for template placeholders.

## What Was Implemented

### 1. Database Schema (`supabase/migrations/20260521000000_add_page_templates_and_assets.sql`)
- **Added to `menu_pages` table:**
  - `page_template` (TEXT): Template identifier (e.g., "template6")
  - `template_assets` (JSONB): Array of asset configurations for the template

- **Created `page_assets` table:**
  - Stores uploaded images for use in page templates
  - Includes: id, venue_id, name, url, storage_path, file_size, mime_type, timestamps
  - Full RLS policies for secure access
  - Indexed for performance

### 2. Type Definitions (`app/lib/types.ts`)
- **Updated `MenuPage` interface:**
  - Added `pageTemplate?: string`
  - Added `templateAssets?: TemplateAsset[]`

- **New `TemplateAsset` interface:**
  - `slot: string` - Identifier for the template slot (e.g., "image1", "image2")
  - `url?: string` - Public URL of the selected image
  - `assetId?: string` - Reference to the page_assets table

- **New `PageAsset` interface:**
  - Complete type definition for page assets with all metadata

### 3. Asset Gallery Component (`app/components/AssetGallery.tsx`)
A comprehensive image management component featuring:
- **Upload functionality:** Direct image upload to Supabase storage
- **Gallery view:** Grid display of all uploaded assets
- **Selection mode:** Click to select assets for use in templates
- **Delete functionality:** Remove assets from both storage and database
- **Visual feedback:** Selected state, loading states, hover effects
- **Validation:** File type and size checks (max 5MB)

### 4. Updated Page Settings Dialog (`app/components/PageSettingsDialog.tsx`)
Enhanced with:
- **Template Selection:** Dropdown to choose page templates
- **Dynamic Asset Slots:** Shows image placeholders based on selected template
- **Asset Management:** Click placeholders to open asset gallery
- **Preview:** Shows selected images in their slots
- **Remove Assets:** X button to clear selected images
- **Nested Dialog:** Asset gallery opens in a separate dialog

### 5. Supabase Store Updates (`app/lib/supabase-store.ts`)
Updated functions to handle new fields:
- `getMenuPages()`: Now fetches `page_template` and `template_assets`
- `saveMenuPages()`: Saves template configuration
- `updateMenuPage()`: Updates template fields

## How to Use

### For Users:
1. **Navigate to Dashboard:** Go to your venue's dashboard
2. **Access Page Settings:** Click the settings icon on any page tab
3. **Select Template:** Choose "Template 6 - Sidebar Layout" from the dropdown
4. **Add Images (Optional):**
   - Three image slots will appear
   - Click any slot to open the asset gallery
   - Upload new images or select from existing assets
   - Click an image to select it for that slot
   - Use the X button to remove an image from a slot
5. **Save:** Click "Save Settings" to apply changes

### Asset Gallery Features:
- **Upload:** Click "Upload Image" to add new images (max 5MB)
- **Select:** Click any image to use it in the current slot
- **Delete:** Hover over an image and click the trash icon to remove it
- **Visual Feedback:** Selected images show a blue border and checkmark

## Template Configuration

### Currently Available Templates:
- **None (Use Menu Template):** Default - uses the menu-wide template setting
- **Template 6 - Sidebar Layout:** 3 image slots for the sidebar placeholders

### Adding More Templates:
To add more templates, update `AVAILABLE_TEMPLATES` in `PageSettingsDialog.tsx`:

```typescript
const AVAILABLE_TEMPLATES = [
  { id: "", name: "None (Use Menu Template)" },
  { id: "template6", name: "Template 6 - Sidebar Layout", slots: 3 },
  { id: "template1", name: "Template 1 - Hero Layout", slots: 1 },
  // Add more templates here
];
```

## Database Migration

To apply the database changes, run:
```bash
supabase db push
```

Or if using migrations:
```bash
supabase migration up
```

## Technical Details

### Storage:
- Images are stored in the existing `menu-images` bucket
- Path format: `{venueId}/{timestamp}-{random}.{ext}`
- Public URLs are generated for easy access

### Data Flow:
1. User uploads image → Stored in Supabase Storage
2. Asset record created in `page_assets` table
3. User selects asset → Asset ID and URL stored in page's `template_assets`
4. Page renders → Template uses URLs from `template_assets`

### Security:
- RLS policies ensure users can only access their venue's assets
- File validation prevents non-image uploads
- Size limits prevent storage abuse

## Future Enhancements

Potential improvements:
1. **Bulk Upload:** Upload multiple images at once
2. **Image Editing:** Crop, resize, or filter images
3. **Asset Organization:** Folders or tags for better organization
4. **Usage Tracking:** Show which pages use each asset
5. **Template Preview:** Live preview of template with selected images
6. **More Templates:** Add support for Template1-5 with their specific needs
7. **Asset Search:** Search and filter assets by name or date

## Notes

- Template assets are optional - templates will show placeholders if no images are selected
- Deleting an asset doesn't break pages using it (URL remains in template_assets)
- Each page can have its own template independent of other pages
- The feature is fully backward compatible - existing pages without templates continue to work
