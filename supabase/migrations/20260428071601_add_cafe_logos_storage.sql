-- Add logo_url column to venues table
ALTER TABLE venues ADD COLUMN IF NOT EXISTS logo_url TEXT;

-- Create storage bucket for cafe logos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'cafe-logos',
  'cafe-logos',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Policy: Users can upload logos to their own venue folders
DROP POLICY IF EXISTS "Users can upload logos to their venues" ON storage.objects;
CREATE POLICY "Users can upload logos to their venues"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'cafe-logos' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM venues WHERE owner_id = auth.uid()
  )
);

-- Policy: Users can update their own venue logos
DROP POLICY IF EXISTS "Users can update their venue logos" ON storage.objects;
CREATE POLICY "Users can update their venue logos"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'cafe-logos' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM venues WHERE owner_id = auth.uid()
  )
);

-- Policy: Users can delete their own venue logos
DROP POLICY IF EXISTS "Users can delete their venue logos" ON storage.objects;
CREATE POLICY "Users can delete their venue logos"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'cafe-logos' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM venues WHERE owner_id = auth.uid()
  )
);

-- Policy: Anyone can view public cafe logos
DROP POLICY IF EXISTS "Public cafe logos are viewable by anyone" ON storage.objects;
CREATE POLICY "Public cafe logos are viewable by anyone"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'cafe-logos');
