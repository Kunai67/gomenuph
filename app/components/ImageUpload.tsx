'use client';

import { useState, useRef, DragEvent, ChangeEvent, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, Loader2, Crop } from 'lucide-react';
import { uploadImage, validateImageFile, cropImage } from '../lib/image-utils';

interface ImageUploadProps {
  venueId: string;
  currentImage?: string;
  onImageUploaded: (url: string, path: string) => void;
  onImageRemoved?: () => void;
  className?: string;
}

export default function ImageUpload({
  venueId,
  currentImage,
  onImageUploaded,
  onImageRemoved,
  className = '',
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showCrop, setShowCrop] = useState(false);
  const [croppedPreview, setCroppedPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      return;
    }

    setError(null);
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async (compress: boolean = true) => {
    if (!selectedFile) return;

    setUploading(true);
    setError(null);

    try {
      const result = await uploadImage(venueId, selectedFile, compress);
      onImageUploaded(result.url, result.path);
      setSelectedFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setSelectedFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (onImageRemoved) {
      onImageRemoved();
    }
  };

  const startCrop = async () => {
    if (!selectedFile) return;
    
    setError(null);
    
    try {
      // Auto-crop to center square
      const img = new Image();
      const reader = new FileReader();
      
      const croppedBlob = await new Promise<Blob>((resolve, reject) => {
        reader.onload = (e) => {
          img.onload = () => {
            const { naturalWidth, naturalHeight } = img;
            const size = Math.min(naturalWidth, naturalHeight);
            const cropArea = {
              x: (naturalWidth - size) / 2,
              y: (naturalHeight - size) / 2,
              width: size,
              height: size,
            };
            
            cropImage(selectedFile, cropArea).then(resolve).catch(reject);
          };
          img.onerror = () => reject(new Error('Failed to load image'));
          img.src = e.target?.result as string;
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(selectedFile);
      });

      // Create preview URL
      const previewUrl = URL.createObjectURL(croppedBlob);
      setCroppedPreview(previewUrl);
      setShowCrop(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Crop failed');
    }
  };

  const uploadCropped = async () => {
    if (!croppedPreview) return;

    setUploading(true);
    setError(null);

    try {
      // Fetch the blob from the preview URL
      const response = await fetch(croppedPreview);
      const blob = await response.blob();
      const croppedFile = new File([blob], selectedFile?.name || 'cropped.jpg', { type: 'image/jpeg' });
      
      const result = await uploadImage(venueId, croppedFile, false);
      onImageUploaded(result.url, result.path);
      setSelectedFile(null);
      setShowCrop(false);
      setCroppedPreview(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const cancelCrop = () => {
    if (croppedPreview) {
      URL.revokeObjectURL(croppedPreview);
    }
    setCroppedPreview(null);
    setShowCrop(false);
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {!preview ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors ${
            dragActive
              ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-700'
              : 'border-zinc-300 hover:border-zinc-400 dark:border-zinc-600 dark:hover:border-zinc-500'
          }`}
        >
          <Upload className="mb-3 text-zinc-400" size={32} />
          <p className="mb-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-zinc-500">JPEG, PNG, WebP, or GIF (max 5MB)</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
            onChange={handleChange}
            className="hidden"
          />
        </div>
      ) : (
        <div className="relative">
          <div className="relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
            <img
              ref={imageRef}
              src={showCrop && croppedPreview ? croppedPreview : preview}
              alt="Preview"
              className="h-64 w-full object-cover"
            />
            {!currentImage && !showCrop && (
              <button
                onClick={handleRemove}
                className="absolute right-2 top-2 rounded-full bg-white p-1.5 shadow-lg hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700"
              >
                <X size={16} />
              </button>
            )}
            {showCrop && croppedPreview && (
              <div className="absolute left-2 top-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                Square crop preview
              </div>
            )}
          </div>

          {selectedFile && !showCrop && (
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => handleUpload(true)}
                disabled={uploading}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                {uploading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    Upload
                  </>
                )}
              </button>
              {/* <button
                onClick={startCrop}
                disabled={uploading}
                className="flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <Crop size={16} />
                Crop
              </button> */}
            </div>
          )}

          {showCrop && croppedPreview && (
            <div className="mt-3 flex gap-2">
              <button
                onClick={uploadCropped}
                disabled={uploading}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                {uploading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    Upload Square
                  </>
                )}
              </button>
              <button
                onClick={cancelCrop}
                disabled={uploading}
                className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                Cancel
              </button>
            </div>
          )}

          {currentImage && (
            <button
              onClick={handleRemove}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <X size={16} />
              Remove Image
            </button>
          )}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      )}
    </div>
  );
}
