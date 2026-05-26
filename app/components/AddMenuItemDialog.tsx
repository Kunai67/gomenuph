"use client";

import { useState, useCallback, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { MenuItem } from "../lib/types";
import { Upload } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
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
  categories: Array<{ id: string; name: string; pageId?: string }>;
  onAddItem: (item: MenuItem) => Promise<void>;
  onShowImageUpload: () => void;
  onShowImageGallery: () => void;
  preselectedCategoryId?: string;
  imageUrl?: string;
  isAdding?: boolean;
  activePageId?: string | null;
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
  activePageId,
}: AddMenuItemDialogProps) {
  const filteredCategories = activePageId
    ? categories.filter((c) => c.pageId === activePageId)
    : categories;
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    soldOut: false,
    popular: false,
    categoryId: preselectedCategoryId,
    image: imageUrl,
  });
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
    if (open) {
      setNewItem({
        soldOut: false,
        popular: false,
        categoryId: preselectedCategoryId,
        image: imageUrl,
      });
      setErrors({});
      setTouched({});
    }
  }, [open, preselectedCategoryId]);

  useEffect(() => {
    if (imageUrl) {
      setNewItem((prev) => ({ ...prev, image: imageUrl }));
    }
  }, [imageUrl]);

  const handleNameChange = useCallback(
    (value: string) => {
      setNewItem((prev) => ({ ...prev, name: value }));
      if (touched.name) {
        setErrors((prev) => ({ ...prev, name: !value.trim() }));
      }
    },
    [touched.name],
  );

  const handlePriceChange = useCallback(
    (value: string) => {
      const price = parseFloat(value);
      setNewItem((prev) => ({ ...prev, price }));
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
    setNewItem((prev) => ({ ...prev, description: value }));
  }, []);

  const handleImageChange = useCallback((value: string) => {
    setNewItem((prev) => ({ ...prev, image: value }));
  }, []);

  const handleCategoryChange = useCallback(
    (value: string) => {
      setNewItem((prev) => ({ ...prev, categoryId: value }));
      if (touched.categoryId) {
        setErrors((prev) => ({ ...prev, categoryId: !value }));
      }
    },
    [touched.categoryId],
  );

  const handleSoldOutChange = useCallback((checked: boolean) => {
    setNewItem((prev) => ({ ...prev, soldOut: checked }));
  }, []);

  const handlePopularChange = useCallback((checked: boolean) => {
    setNewItem((prev) => ({ ...prev, popular: checked }));
  }, []);

  const handleAdd = useCallback(async () => {
    // Mark all fields as touched
    setTouched({ name: true, price: true, categoryId: true });

    // Validate all fields
    const newErrors = {
      name: !newItem.name?.trim(),
      price: !newItem.price || isNaN(newItem.price) || newItem.price <= 0,
      categoryId: !newItem.categoryId,
    };
    setErrors(newErrors);

    // Check if there are any errors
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

    const item: MenuItem = {
      id: uuidv4(),
      name: newItem.name!,
      description: newItem.description || "",
      price: Number(newItem.price),
      categoryId: newItem.categoryId!,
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
    setErrors({});
    setTouched({});
  }, [newItem, onAddItem, preselectedCategoryId]);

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
          <div className="flex flex-col gap-1">
            <input
              placeholder="Name *"
              value={newItem.name || ""}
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
              value={newItem.price || ""}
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
            value={newItem.description || ""}
            onChange={(e) => handleDescriptionChange(e.target.value)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 sm:col-span-2 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <div className="flex flex-col gap-1 sm:col-span-2">
            <select
              value={newItem.categoryId || ""}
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
              {filteredCategories.map((c) => (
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
