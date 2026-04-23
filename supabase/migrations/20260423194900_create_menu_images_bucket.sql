-- Create storage bucket for menu item images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'menu-images',
  'menu-images',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Policy: Users can upload images to their own venue folders
DROP POLICY IF EXISTS "Users can upload menu images to their venues" ON storage.objects;
CREATE POLICY "Users can upload menu images to their venues"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'menu-images' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM venues WHERE owner_id = auth.uid()
  )
);

-- Policy: Users can update their own venue images
DROP POLICY IF EXISTS "Users can update their venue menu images" ON storage.objects;
CREATE POLICY "Users can update their venue menu images"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'menu-images' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM venues WHERE owner_id = auth.uid()
  )
);

-- Policy: Users can delete their own venue images
DROP POLICY IF EXISTS "Users can delete their venue menu images" ON storage.objects;
CREATE POLICY "Users can delete their venue menu images"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'menu-images' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM venues WHERE owner_id = auth.uid()
  )
);

-- Policy: Anyone can view public menu images
DROP POLICY IF EXISTS "Public menu images are viewable by anyone" ON storage.objects;
CREATE POLICY "Public menu images are viewable by anyone"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'menu-images');
