"use client";

import { useState, useCallback, useEffect } from "react";
import { MenuItem } from "../lib/types";
import { Upload, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { deleteImage } from "../lib/image-utils";

interface EditMenuItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: MenuItem | null;
  categories: Array<{ id: string; name: string }>;
  onSaveItem: (item: MenuItem) => Promise<void>;
  onShowImageUpload: () => void;
  onShowImageGallery: () => void;
  imageUrl?: string;
  isSaving?: boolean;
}

export default function EditMenuItemDialog({
  open,
  onOpenChange,
  item,
  categories,
  onSaveItem,
  onShowImageUpload,
  onShowImageGallery,
  imageUrl,
  isSaving = false,
}: EditMenuItemDialogProps) {
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [errors, setErrors] = useState<{
    name?: boolean;
    price?: boolean;
    categoryId?: boolean;
  }>({});
  const [touched, setTouched] = useState<{
    name?: boolean;
    price?: boolean;
    categoryId?: boolean;
  }>({});

  useEffect(() => {
    if (open && item) {
      setEditingItem({ ...item });
      setErrors({});
      setTouched({});
    }
  }, [open, item]);

  useEffect(() => {
    if (imageUrl && editingItem) {
      setEditingItem((prev) => (prev ? { ...prev, image: imageUrl } : null));
    }
  }, [imageUrl]);

  const handleNameChange = useCallback(
    (value: string) => {
      setEditingItem((prev) => (prev ? { ...prev, name: value } : null));
      if (touched.name) {
        setErrors((prev) => ({ ...prev, name: !value.trim() }));
      }
    },
    [touched.name],
  );

  const handlePriceChange = useCallback(
    (value: string) => {
      const price = parseFloat(value);
      setEditingItem((prev) => (prev ? { ...prev, price } : null));
      if (touched.price) {
        setErrors((prev) => ({
          ...prev,
          price: !value || isNaN(price) || price <= 0,
        }));
      }
    },
    [touched.price],
  );

  const handleDescriptionChange = useCallback((value: string) => {
    setEditingItem((prev) => (prev ? { ...prev, description: value } : null));
  }, []);

  const handleImageChange = useCallback((value: string) => {
    setEditingItem((prev) => (prev ? { ...prev, image: value } : null));
  }, []);

  const handleCategoryChange = useCallback(
    (value: string) => {
      setEditingItem((prev) => (prev ? { ...prev, categoryId: value } : null));
      if (touched.categoryId) {
        setErrors((prev) => ({ ...prev, categoryId: !value }));
      }
    },
    [touched.categoryId],
  );

  const handleSoldOutChange = useCallback((checked: boolean) => {
    setEditingItem((prev) => (prev ? { ...prev, soldOut: checked } : null));
  }, []);

  const handlePopularChange = useCallback((checked: boolean) => {
    setEditingItem((prev) => (prev ? { ...prev, popular: checked } : null));
  }, []);

  const handleSave = useCallback(async () => {
    if (!editingItem) return;

    setTouched({ name: true, price: true, categoryId: true });

    const newErrors = {
      name: !editingItem.name?.trim(),
      price: !editingItem.price || isNaN(editingItem.price) || editingItem.price <= 0,
      categoryId: !editingItem.categoryId,
    };
    setErrors(newErrors);

    if (newErrors.name || newErrors.price || newErrors.categoryId) {
      const missingFields = [];
      if (newErrors.name) missingFields.push("Name");
      if (newErrors.price) missingFields.push("Price");
      if (newErrors.categoryId) missingFields.push("Category");
      toast.error(
        `Please fill in required fields: ${missingFields.join(", ")}`,
      );
      return;
    }

    await onSaveItem(editingItem);
    setEditingItem(null);
    setErrors({});
    setTouched({});
  }, [editingItem, onSaveItem]);

  const handleCancel = useCallback(() => {
    setEditingItem(null);
    onOpenChange(false);
  }, [onOpenChange]);

  const handleRemoveImage = useCallback(async () => {
    if (!editingItem) return;
    
    if (editingItem.imagePath) {
      try {
        await deleteImage(editingItem.imagePath);
      } catch (error) {
        console.error("Failed to delete image:", error);
      }
    }
    handleImageChange("");
  }, [editingItem, handleImageChange]);

  if (!editingItem) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Menu Item</DialogTitle>
          <DialogDescription>Update the details of your menu item</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <input
              placeholder="Name *"
              value={editingItem.name || ""}
              onChange={(e) => handleNameChange(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              className={`rounded-lg border px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:bg-zinc-700 dark:text-zinc-100 ${
                touched.name && errors.name
                  ? "border-red-500 focus:border-red-500 dark:border-red-500"
                  : "border-zinc-200 dark:border-zinc-600"
              }`}
            />
            {touched.name && errors.name && (
              <span className="text-xs text-red-600 dark:text-red-400">
                Name is required
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <input
              placeholder="Price *"
              type="number"
              step="0.01"
              value={editingItem.price || ""}
              onChange={(e) => handlePriceChange(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, price: true }))}
              className={`rounded-lg border px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:bg-zinc-700 dark:text-zinc-100 ${
                touched.price && errors.price
                  ? "border-red-500 focus:border-red-500 dark:border-red-500"
                  : "border-zinc-200 dark:border-zinc-600"
              }`}
            />
            {touched.price && errors.price && (
              <span className="text-xs text-red-600 dark:text-red-400">
                Valid price is required
              </span>
            )}
          </div>
          <input
            placeholder="Description"
            value={editingItem.description || ""}
            onChange={(e) => handleDescriptionChange(e.target.value)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 sm:col-span-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <div className="flex flex-col gap-1 sm:col-span-2">
            <select
              value={editingItem.categoryId || ""}
              onChange={(e) => handleCategoryChange(e.target.value)}
              onBlur={() =>
                setTouched((prev) => ({ ...prev, categoryId: true }))
              }
              className={`rounded-lg border px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:bg-zinc-700 dark:text-zinc-100 ${
                touched.categoryId && errors.categoryId
                  ? "border-red-500 focus:border-red-500 dark:border-red-500"
                  : "border-zinc-200 dark:border-zinc-600"
              }`}
            >
              <option value="">Select category *</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {touched.categoryId && errors.categoryId && (
              <span className="text-xs text-red-600 dark:text-red-400">
                Category is required
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            {!editingItem.image ? (
              <div className="flex gap-2">
                <input
                  placeholder="Image URL (optional)"
                  value={editingItem.image || ""}
                  onChange={(e) => handleImageChange(e.target.value)}
                  className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={onShowImageUpload}
                  className="rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                >
                  <Upload size={16} />
                </button>
                <button
                  type="button"
                  onClick={onShowImageGallery}
                  className="rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                >
                  Gallery
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-600">
                  <img
                    src={editingItem.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onShowImageUpload}
                    className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                  >
                    Change Image
                  </button>
                  <button
                    type="button"
                    onClick={onShowImageGallery}
                    className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                  >
                    Gallery
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-4 sm:col-span-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox
                checked={editingItem.soldOut || false}
                onCheckedChange={handleSoldOutChange}
              />
              Sold Out
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox
                checked={editingItem.popular || false}
                onCheckedChange={handlePopularChange}
              />
              Popular
            </label>
          </div>
        </div>
        <div className="flex gap-2 justify-end mt-4">
          <button
            onClick={handleCancel}
            disabled={isSaving}
            className="flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 dark:border-zinc-600 dark:text-zinc-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving && (
              <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent dark:border-zinc-900 dark:border-t-transparent"></div>
            )}
            Save Changes
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
