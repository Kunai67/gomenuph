"use client";

import { useState, useCallback, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { MenuItem } from "../lib/types";
import { Upload } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AddMenuItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: Array<{ id: string; name: string }>;
  onAddItem: (item: MenuItem) => Promise<void>;
  onShowImageUpload: () => void;
  onShowImageGallery: () => void;
  preselectedCategoryId?: string;
  imageUrl?: string;
  isAdding?: boolean;
}

export default function AddMenuItemDialog({
  open,
  onOpenChange,
  categories,
  onAddItem,
  onShowImageUpload,
  onShowImageGallery,
  preselectedCategoryId,
  imageUrl,
  isAdding = false,
}: AddMenuItemDialogProps) {
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    soldOut: false,
    popular: false,
    categoryId: preselectedCategoryId,
    image: imageUrl,
  });

  useEffect(() => {
    if (open) {
      setNewItem({
        soldOut: false,
        popular: false,
        categoryId: preselectedCategoryId,
        image: imageUrl,
      });
    }
  }, [open, preselectedCategoryId]);

  useEffect(() => {
    if (imageUrl) {
      setNewItem((prev) => ({ ...prev, image: imageUrl }));
    }
  }, [imageUrl]);

  const handleNameChange = useCallback((value: string) => {
    setNewItem((prev) => ({ ...prev, name: value }));
  }, []);

  const handlePriceChange = useCallback((value: string) => {
    setNewItem((prev) => ({ ...prev, price: parseFloat(value) }));
  }, []);

  const handleDescriptionChange = useCallback((value: string) => {
    setNewItem((prev) => ({ ...prev, description: value }));
  }, []);

  const handleImageChange = useCallback((value: string) => {
    setNewItem((prev) => ({ ...prev, image: value }));
  }, []);

  const handleCategoryChange = useCallback((value: string) => {
    setNewItem((prev) => ({ ...prev, categoryId: value }));
  }, []);

  const handleSoldOutChange = useCallback((checked: boolean) => {
    setNewItem((prev) => ({ ...prev, soldOut: checked }));
  }, []);

  const handlePopularChange = useCallback((checked: boolean) => {
    setNewItem((prev) => ({ ...prev, popular: checked }));
  }, []);

  const handleAdd = useCallback(async () => {
    if (!newItem.name || !newItem.categoryId || newItem.price == null) return;

    const item: MenuItem = {
      id: uuidv4(),
      name: newItem.name,
      description: newItem.description || "",
      price: Number(newItem.price),
      categoryId: newItem.categoryId,
      image: newItem.image || "",
      soldOut: newItem.soldOut || false,
      popular: newItem.popular || false,
    };

    await onAddItem(item);
    setNewItem({ 
      soldOut: false, 
      popular: false,
      categoryId: preselectedCategoryId,
      image: undefined,
      name: undefined,
      description: undefined,
      price: undefined,
    });
  }, [newItem, onAddItem, onOpenChange, preselectedCategoryId]);

  const handleCancel = useCallback(() => {
    setNewItem({ soldOut: false, popular: false });
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Menu Item</DialogTitle>
          <DialogDescription>Add a new item to your menu</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            placeholder="Name"
            value={newItem.name || ""}
            onChange={(e) => handleNameChange(e.target.value)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <input
            placeholder="Price"
            type="number"
            step="0.01"
            value={newItem.price || ""}
            onChange={(e) => handlePriceChange(e.target.value)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <select
            value={newItem.categoryId || ""}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 sm:col-span-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <div className="flex flex-col gap-2 sm:col-span-2">
            {!newItem.image ? (
              <div className="flex gap-2">
                <input
                  placeholder="Image URL (optional)"
                  value={newItem.image || ""}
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
                    src={newItem.image}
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
                    onClick={() => handleImageChange("")}
                    className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
          <input
            placeholder="Description"
            value={newItem.description || ""}
            onChange={(e) => handleDescriptionChange(e.target.value)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 sm:col-span-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <div className="flex items-center gap-4 sm:col-span-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox
                checked={newItem.soldOut || false}
                onCheckedChange={handleSoldOutChange}
              />
              Sold Out
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox
                checked={newItem.popular || false}
                onCheckedChange={handlePopularChange}
              />
              Popular
            </label>
          </div>
        </div>
        <div className="flex gap-2 justify-end mt-4">
          <button
            onClick={handleCancel}
            className="flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={isAdding}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAdding && (
              <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent dark:border-zinc-900 dark:border-t-transparent"></div>
            )}
            Add Item
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
