"use client";

import { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AddCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddCategory: (name: string) => Promise<void>;
}

export default function AddCategoryDialog({
  open,
  onOpenChange,
  onAddCategory,
}: AddCategoryDialogProps) {
  const [newCategory, setNewCategory] = useState("Coffee");

  const handleAdd = useCallback(async () => {
    if (!newCategory.trim()) return;
    await onAddCategory(newCategory.trim());
    setNewCategory("Coffee");
    onOpenChange(false);
  }, [newCategory, onAddCategory, onOpenChange]);

  const handleCancel = useCallback(() => {
    setNewCategory("");
    onOpenChange(false);
  }, [onOpenChange]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleAdd();
      }
    },
    [handleAdd]
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Category</DialogTitle>
          <DialogDescription>
            Create a new category for your menu items
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <input
            autoFocus
            placeholder="Category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={handleCancel}
              className="rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-white dark:text-zinc-900"
            >
              Add Category
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
