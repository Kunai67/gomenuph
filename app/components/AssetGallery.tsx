"use client";

import { useState, useEffect } from "react";
import { PageAsset } from "../lib/types";
import { createClient } from "../lib/supabase/client";
import { Trash2, Upload, X, Check } from "lucide-react";
import { toast } from "sonner";

interface AssetGalleryProps {
  venueId: string;
  onSelectAsset?: (asset: PageAsset) => void;
  selectedAssetId?: string;
  showUpload?: boolean;
}

export default function AssetGallery({
  venueId,
  onSelectAsset,
  selectedAssetId,
  showUpload = true,
}: AssetGalleryProps) {
  const [assets, setAssets] = useState<PageAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadAssets();
  }, [venueId]);

  const loadAssets = async () => {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("page_assets")
        .select("*")
        .eq("venue_id", venueId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setAssets(
        data.map((asset) => ({
          id: asset.id,
          venueId: asset.venue_id,
          name: asset.name,
          url: asset.url,
          storagePath: asset.storage_path,
          fileSize: asset.file_size,
          mimeType: asset.mime_type,
          createdAt: asset.created_at,
          updatedAt: asset.updated_at,
        }))
      );
    } catch (error) {
      console.error("Failed to load assets:", error);
      toast.error("Failed to load assets");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${venueId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("menu-images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("menu-images").getPublicUrl(filePath);

      const { data: assetData, error: insertError } = await supabase
        .from("page_assets")
        .insert({
          venue_id: venueId,
          name: file.name,
          url: publicUrl,
          storage_path: filePath,
          file_size: file.size,
          mime_type: file.type,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      toast.success("Asset uploaded successfully");
      await loadAssets();
    } catch (error) {
      console.error("Failed to upload asset:", error);
      toast.error("Failed to upload asset");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (asset: PageAsset) => {
    if (!confirm(`Delete ${asset.name}?`)) return;

    setDeleting(asset.id);

    try {
      const supabase = createClient();

      const { error: storageError } = await supabase.storage
        .from("menu-images")
        .remove([asset.storagePath]);

      if (storageError) {
        console.error("Failed to delete from storage:", storageError);
      }

      const { error: dbError } = await supabase
        .from("page_assets")
        .delete()
        .eq("id", asset.id);

      if (dbError) throw dbError;

      toast.success("Asset deleted successfully");
      await loadAssets();
    } catch (error) {
      console.error("Failed to delete asset:", error);
      toast.error("Failed to delete asset");
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-zinc-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showUpload && (
        <div className="flex items-center gap-2">
          <label className="flex-1 cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
            <div className="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-600 hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:bg-zinc-700">
              {uploading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent"></div>
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload size={16} />
                  <span>Upload Image</span>
                </>
              )}
            </div>
          </label>
        </div>
      )}

      {assets.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            No assets uploaded yet. Upload images to use in your page templates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className={`group relative aspect-square overflow-hidden rounded-lg border-2 ${
                selectedAssetId === asset.id
                  ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800"
                  : "border-zinc-200 dark:border-zinc-700"
              } ${onSelectAsset ? "cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-600" : ""}`}
              onClick={() => onSelectAsset?.(asset)}
            >
              <img
                src={asset.url}
                alt={asset.name}
                className="h-full w-full object-cover"
              />
              {selectedAssetId === asset.id && (
                <div className="absolute top-2 right-2 rounded-full bg-blue-500 p-1 text-white">
                  <Check size={14} />
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/40">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(asset);
                  }}
                  disabled={deleting === asset.id}
                  className="absolute top-2 right-2 rounded-full bg-red-500 p-1.5 text-white opacity-0 transition-opacity hover:bg-red-600 group-hover:opacity-100 disabled:opacity-50"
                >
                  {deleting === asset.id ? (
                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="truncate text-xs text-white">{asset.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
