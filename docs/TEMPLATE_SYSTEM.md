# Template System Implementation

## Overview

The menu template system now supports custom layout formats in addition to the existing color/style templates. This allows venues to choose completely different menu layouts and designs.

## Architecture

### Two-Tier Template System

1. **Template (Color/Style)**: `basic`, `modern`, `warm`, `elegant`, `vibrant`, `minimalist`, `rustic`
   - Controls colors, fonts, and basic styling
   - Used when `templateFormat` is not set or is `default`

2. **Template Format (Layout)**: `default`, `template1`, etc.
   - Controls the entire layout and structure
   - Overrides the default template when set
   - Each format is a completely custom React component

## Files Modified/Created

### New Files
- `/components/menu-templates/Template1.tsx` - Vintage coffee menu template
- `/components/menu-templates/index.tsx` - Template registry and loader
- `/components/menu-templates/README.md` - Template development guide
- `/supabase/migrations/20260429000000_add_template_format.sql` - Database migration

### Modified Files
- `/app/lib/types.ts` - Added `TemplateFormat` type and `templateFormat` field
- `/app/lib/supabase-store.ts` - Updated to fetch/save `template_format`
- `/app/menu/[slug]/page.tsx` - Added custom template rendering logic

## Usage

### For Venue Owners

To use a custom template format:

1. Go to venue settings in the admin panel
2. Set `templateFormat` to the desired template (e.g., `template1`)
3. Save settings
4. The menu will now use the custom layout

### For Developers

#### Using an Existing Template

Set the `templateFormat` field in venue settings:
```typescript
{
  name: "Alto Coffee",
  tagline: "Artisan Coffee Shop",
  template: "warm",
  templateFormat: "template1", // Use vintage coffee template
  currency: "$"
}
```

#### Creating a New Template

See `/components/menu-templates/README.md` for detailed instructions.

Quick steps:
1. Create component in `/components/menu-templates/`
2. Register in `/components/menu-templates/index.tsx`
3. Add to `TemplateFormat` type in `/app/lib/types.ts`
4. Run migration if needed

## Database Schema

```sql
-- venue_settings table
template_format TEXT DEFAULT 'default'
```

## Template Props

All custom templates receive:
```typescript
interface MenuTemplateProps {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
}
```

## Available Templates

### Template1 - Vintage Coffee Menu
- **Style**: Vintage/retro coffee shop aesthetic
- **Colors**: Cream background (#f5f1e8) with brown text (#4a3428)
- **Fonts**: Playfair Display (logo), Inter (body)
- **Layout**: Two-column with custom coffee character illustrations
- **Best For**: Coffee shops, cafes, artisan beverage menus

## Migration Path

### Running the Migration

```bash
# Apply the migration to add template_format column
supabase db push
```

### Backward Compatibility

- Existing venues will have `template_format = 'default'`
- Default behavior is unchanged
- No breaking changes to existing functionality

## Future Enhancements

Potential template formats to add:
- `template2` - Modern grid layout
- `template3` - Restaurant fine dining
- `template4` - Fast food/quick service
- `template5` - Bar/cocktail menu
- `template6` - Bakery/dessert showcase
- `template7` - Food truck/street food
