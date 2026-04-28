# Menu Templates

This directory contains custom menu template components that can be used to display menus with different layouts and designs.

## How It Works

1. **Template Components**: Each template is a React component that receives menu data and renders it in a unique layout
2. **Template Selection**: Set `templateFormat` in the venue's `CafeSettings` to use a custom template
3. **Fallback**: If no `templateFormat` is set, the default template system is used

## Available Templates

### Template1 - Vintage Coffee Menu
A vintage-style coffee menu with:
- Playfair Display font for the logo
- Inter font for body text
- Two-column layout
- Custom coffee character illustrations
- Cream and brown color scheme
- Perfect for coffee shops and cafes

**Usage**: Set `templateFormat: 'template1'` in venue settings

### Template2 - Modern Cafe Menu
A clean, modern cafe menu with:
- Aileron font (bold, sans-serif)
- Bright blue (#1c32c7) as primary color
- Cream background (#fff9ea)
- Two-column layout with large "MENU" header
- Coffee cup illustrations
- Bold typography with underlined section headers
- Perfect for modern cafes, dessert shops, specialty coffee

**Usage**: Set `templateFormat: 'template2'` in venue settings

### Template3 - Elegant Framed Menu
An elegant, decorative menu with ornate framing:
- Genty font for headings (cursive, elegant)
- Nunito font for body text
- Forest green (#026c20) as primary color
- Cream background (#fdfbed)
- Decorative border with corner cuts and dotted frame
- Coffee cup, pastry, and sparkle illustrations
- Wavy decorative lines
- Two-column layout
- Perfect for upscale cafes, bakeries, tea houses, elegant restaurants

**Usage**: Set `templateFormat: 'template3'` in venue settings

### Template4 - Playful Cat Cafe Menu
A fun, whimsical menu with cat illustrations:
- Cubao font for vertical "MENU" text
- Klose Slab font for section headings
- Nunito Sans Condensed for body text
- Olive green (#454b1f) as primary color with black accents
- Beige background (#eadeca)
- Vertical sidebar with decorative cutouts
- Playful cat illustrations (cat in cup, cat with pastries, cat holding cups)
- Dotted border frame
- Single column layout with dashed section dividers
- Perfect for cat cafes, playful coffee shops, pet-friendly venues

**Usage**: Set `templateFormat: 'template4'` in venue settings

### Template5 - Chalkboard Menu
A simple, classic chalkboard-style menu:
- WC Mano Negra Bold font for headings
- Slopes font for body text
- Black and white color scheme
- Dark chalkboard background with texture overlay
- Hand-drawn style decorative elements (arrows, coffee cups, beans, leaves)
- Two-column layout
- Horizontal divider lines
- Perfect for cafes, bistros, rustic restaurants, coffee shops

**Usage**: Set `templateFormat: 'template5'` in venue settings

## Creating a New Template

1. Create a new component file in this directory (e.g., `Template2.tsx`)
2. Import required types:
   ```tsx
   import { MenuItem, Category, CafeSettings } from '../../app/lib/types';
   ```
3. Create your component with the required props:
   ```tsx
   interface Template2Props {
     items: MenuItem[];
     categories: Category[];
     settings: CafeSettings;
   }
   
   export default function Template2({ items, categories, settings }: Template2Props) {
     // Your custom layout here
   }
   ```
4. Register it in `index.tsx`:
   ```tsx
   import Template2 from './Template2';
   
   export const menuTemplates: Record<string, MenuTemplateComponent> = {
     template1: Template1,
     template2: Template2, // Add your template
   };
   ```
5. Update the `TemplateFormat` type in `/app/lib/types.ts`:
   ```tsx
   export type TemplateFormat = 'default' | 'template1' | 'template2';
   ```

## Template Props

All templates receive these props:

- `items: MenuItem[]` - Array of menu items
- `categories: Category[]` - Array of categories
- `settings: CafeSettings` - Venue settings including name, tagline, currency, etc.

## Best Practices

- Use Google Fonts for custom typography
- Make templates responsive (mobile-first)
- Respect the `settings.currency` for price formatting
- Use `settings.name` and `settings.tagline` for branding
- Keep templates self-contained (include all necessary styles)
- Consider accessibility (semantic HTML, ARIA labels)
