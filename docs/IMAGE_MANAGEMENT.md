# Image Management System

## Overview
The image management system provides professional image handling for menu items with upload, compression, cropping, and gallery features.

## Features Implemented

### ✅ Supabase Storage Integration
- **Storage Bucket**: `menu-images` bucket with 5MB file size limit
- **Allowed Formats**: JPEG, JPG, PNG, WebP, GIF
- **Public Access**: Images are publicly accessible via CDN URLs
- **Row Level Security**: Users can only upload/manage images for their own venues

### ✅ Image Upload Component
**Location**: `app/components/ImageUpload.tsx`

Features:
- Drag-and-drop file upload
- Click to browse file selection
- Image preview before upload
- Automatic image compression (max 1200x1200px, 85% quality)
- Basic cropping functionality
- File validation (type and size)
- Upload progress indication
- Error handling

### ✅ Image Gallery Component
**Location**: `app/components/ImageGallery.tsx`

Features:
- Display all uploaded images for a venue
- Grid layout with thumbnails
- Image selection for reuse
- Delete images with confirmation
- Refresh gallery
- Visual feedback for selected image

### ✅ Image Utilities
**Location**: `app/lib/image-utils.ts`

Functions:
- `compressImage(file)` - Compress images to optimize file size
- `cropImage(file, cropArea)` - Crop images to specified dimensions
- `uploadImage(venueId, file, compress)` - Upload to Supabase Storage
- `deleteImage(path)` - Delete from storage
- `listVenueImages(venueId)` - List all venue images
- `validateImageFile(file)` - Validate file type and size

### ✅ Dashboard Integration
Images can be added to menu items via:
1. **Direct URL Input** - Paste image URL manually
2. **Upload Button** - Opens upload modal for new images
3. **Gallery Button** - Opens gallery to reuse existing images

Both "Add Item" and "Edit Item" forms support all three methods.

## Database Schema

### Storage Bucket
```sql
bucket_id: 'menu-images'
public: true
file_size_limit: 5242880 (5MB)
allowed_mime_types: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
```

### Menu Items Table
```sql
ALTER TABLE menu_items
ADD COLUMN image_path TEXT;
```
- `image`: Public URL of the image
- `image_path`: Storage path (for cleanup/management)

## Usage

### Uploading an Image
1. Click the image icon button in the item form
2. Drag and drop or click to select an image
3. Preview the image
4. Optionally crop the image
5. Click "Upload" to save to storage
6. Image URL is automatically populated

### Using Gallery
1. Click "Gallery" button in the item form
2. Browse previously uploaded images
3. Click an image to select it
4. Image URL is automatically populated

### Deleting Images
- Hover over an image in the gallery
- Click the trash icon
- Confirm deletion
- Image is removed from storage

## File Organization
Images are stored in venue-specific folders:
```
menu-images/
  ├── {venueId}/
  │   ├── {timestamp}-{random}.jpg
  │   ├── {timestamp}-{random}.png
  │   └── ...
```

## Security

### Row Level Security Policies
1. **Upload**: Users can only upload to their own venue folders
2. **Update**: Users can only update their own venue images
3. **Delete**: Users can only delete their own venue images
4. **Select**: Public read access for all images

### Validation
- File type validation (client-side)
- File size validation (5MB max)
- Venue ownership verification (server-side via RLS)

## Performance Optimizations
- Automatic image compression before upload
- Lazy loading in gallery
- CDN delivery via Supabase Storage
- Optimized image dimensions (max 1200x1200)

## Future Enhancements (Not in MVP)
- [ ] Advanced cropping with aspect ratio presets
- [ ] Bulk image upload
- [ ] Image filters and adjustments
- [ ] Image optimization on-the-fly
- [ ] Image CDN integration (Cloudinary/Imgix)
- [ ] Automatic alt text generation
- [ ] Image analytics (views, clicks)

## Troubleshooting

### Images not uploading
1. Check Supabase Storage is enabled
2. Verify bucket exists and is public
3. Check RLS policies are applied
4. Ensure file size is under 5MB
5. Verify file type is allowed

### Images not displaying
1. Check image URL is valid
2. Verify bucket is public
3. Check CORS settings in Supabase
4. Ensure image path is correct

### Gallery not loading
1. Verify venueId is correct
2. Check user has access to venue
3. Ensure images exist in storage
4. Check browser console for errors

## Migration Instructions

To apply the image management system:

1. Run migrations:
```bash
supabase db push
```

2. Verify storage bucket exists:
```bash
supabase storage ls
```

3. Test upload in dashboard
4. Verify RLS policies are working

## API Reference

### uploadImage
```typescript
uploadImage(venueId: string, file: File, compress?: boolean): Promise<ImageUploadResult>
```

### deleteImage
```typescript
deleteImage(path: string): Promise<void>
```

### listVenueImages
```typescript
listVenueImages(venueId: string): Promise<Array<{ name: string; url: string; path: string }>>
```

### compressImage
```typescript
compressImage(file: File): Promise<Blob>
```

### cropImage
```typescript
cropImage(file: File, cropArea: { x: number; y: number; width: number; height: number }): Promise<Blob>
```
