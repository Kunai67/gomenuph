'use client';

import { useState, useEffect } from 'react';
import { Image as ImageIcon, Loader2, Trash2, Check } from 'lucide-react';
import { listVenueImages, deleteImage } from '../lib/image-utils';
import ConfirmDialog from './ConfirmDialog';

interface ImageGalleryProps {
  venueId: string;
  onImageSelected: (url: string, path: string) => void;
  selectedImage?: string;
  className?: string;
}

export default function ImageGallery({
  venueId,
  onImageSelected,
  selectedImage,
  className = '',
}: ImageGalleryProps) {
  const [images, setImages] = useState<Array<{ name: string; url: string; path: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; path: string }>({ open: false, path: '' });

  const loadImages = async () => {
    setLoading(true);
    setError(null);
    try {
      const venueImages = await listVenueImages(venueId);
      setImages(venueImages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load images');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (venueId) {
      loadImages();
    }
  }, [venueId]);

  const handleDelete = async (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteDialog({ open: true, path });
  };

  const confirmDelete = async () => {
    const { path } = deleteDialog;
    setDeleting(path);
    try {
      await deleteImage(path);
      setImages((prev) => prev.filter((img) => img.path !== path));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete image');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className={`flex items-center justify-center rounded-xl border border-zinc-200 p-8 dark:border-zinc-700 ${className}`}>
        <Loader2 className="animate-spin text-zinc-400" size={24} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200 ${className}`}>
        {error}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center rounded-xl border border-zinc-200 p-8 dark:border-zinc-700 ${className}`}>
        <ImageIcon className="mb-2 text-zinc-400" size={32} />
        <p className="text-sm text-zinc-500">No images uploaded yet</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Image Gallery ({images.length})
        </h3>
        <button
          onClick={loadImages}
          className="text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
        >
          Refresh
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {images.map((image) => (
          <div
            key={image.path}
            onClick={() => onImageSelected(image.url, image.path)}
            className={`group relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
              selectedImage === image.url
                ? 'border-zinc-900 dark:border-zinc-100'
                : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-500'
            }`}
          >
            <img
              src={image.url}
              alt={image.name}
              className="h-full w-full object-cover"
            />
            {selectedImage === image.url && (
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/50">
                <div className="rounded-full bg-white p-1">
                  <Check size={16} className="text-zinc-900" />
                </div>
              </div>
            )}
            <button
              onClick={(e) => handleDelete(image.path, e)}
              disabled={deleting === image.path}
              className="absolute right-1 top-1 rounded-full bg-white p-1.5 opacity-0 shadow-lg transition-opacity hover:bg-red-50 group-hover:opacity-100 disabled:opacity-50 dark:bg-zinc-800 dark:hover:bg-red-900/20"
            >
              {deleting === image.path ? (
                <Loader2 size={12} className="animate-spin text-zinc-600" />
              ) : (
                <Trash2 size={12} className="text-red-600" />
              )}
            </button>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, path: '' })}
        onConfirm={confirmDelete}
        title="Delete Image"
        description="Are you sure you want to delete this image?"
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
