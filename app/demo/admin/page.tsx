"use client";

import { useState, useEffect } from "react";
import { DemoStorage } from "../lib/demo-storage";
import { DemoMenuItem, DemoCategory } from "../lib/demo-data";
import {
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Copy,
  Check,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function DemoDashboardPage() {
  const [categories, setCategories] = useState<DemoCategory[]>([]);
  const [items, setItems] = useState<DemoMenuItem[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(),
  );
  const [menuUrl, setMenuUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [addItemDialog, setAddItemDialog] = useState<{
    open: boolean;
    categoryId: string | null;
  }>({ open: false, categoryId: null });
  const [editItemDialog, setEditItemDialog] = useState<{
    open: boolean;
    item: DemoMenuItem | null;
  }>({ open: false, item: null });
  const [addCategoryDialog, setAddCategoryDialog] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [itemForm, setItemForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    loadData();
    const venue = DemoStorage.getVenue();
    if (typeof window !== "undefined") {
      const url = new URL(
        `/menu/${venue.slug}`,
        window.location.origin,
      ).toString();
      setMenuUrl(url);
    }
  }, []);

  const copyToClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(menuUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = menuUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const loadData = () => {
    const cats = DemoStorage.getCategories();
    const itms = DemoStorage.getItems();
    setCategories(cats);
    setItems(itms);
    setExpandedCategories(new Set(cats.map((c) => c.id)));
  };

  const toggleCategory = (id: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCategories(newExpanded);
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;

    const newCategory: DemoCategory = {
      id: `cat-${Date.now()}`,
      name: newCategoryName,
      displayOrder: categories.length,
    };

    DemoStorage.addCategory(newCategory);
    setNewCategoryName("");
    setAddCategoryDialog(false);
    loadData();
  };

  const handleDeleteCategory = (categoryId: string) => {
    const categoryItems = items.filter((i) => i.categoryId === categoryId);
    if (
      categoryItems.length > 0 &&
      !confirm(
        `Delete category with ${categoryItems.length} items? This cannot be undone.`,
      )
    ) {
      return;
    }

    DemoStorage.deleteCategory(categoryId);
    loadData();
  };

  const handleAddItem = () => {
    if (!addItemDialog.categoryId || !itemForm.name.trim()) return;

    const newItem: DemoMenuItem = {
      id: `item-${Date.now()}`,
      name: itemForm.name,
      description: itemForm.description,
      price: parseFloat(itemForm.price) || 0,
      categoryId: addItemDialog.categoryId,
      imageUrl: null,
      displayOrder: items.filter((i) => i.categoryId === addItemDialog.categoryId)
        .length,
    };

    DemoStorage.addItem(newItem);
    setItemForm({ name: "", description: "", price: "" });
    setAddItemDialog({ open: false, categoryId: null });
    loadData();
  };

  const handleEditItem = () => {
    if (!editItemDialog.item || !itemForm.name.trim()) return;

    DemoStorage.updateItem(editItemDialog.item.id, {
      name: itemForm.name,
      description: itemForm.description,
      price: parseFloat(itemForm.price) || 0,
    });

    setItemForm({ name: "", description: "", price: "" });
    setEditItemDialog({ open: false, item: null });
    loadData();
  };

  const handleDeleteItem = (itemId: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;

    DemoStorage.deleteItem(itemId);
    loadData();
  };

  const openAddItemDialog = (categoryId: string) => {
    setItemForm({ name: "", description: "", price: "" });
    setAddItemDialog({ open: true, categoryId });
  };

  const openEditItemDialog = (item: DemoMenuItem) => {
    setItemForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
    });
    setEditItemDialog({ open: true, item });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Menu Dashboard</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage your menu items and categories
            </p>
          </div>
          <button
            onClick={() => setAddCategoryDialog(true)}
            className="flex items-center gap-2 rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
          >
            <Plus size={16} />
            Add Category
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="flex items-center gap-2 mb-1">
          <h2 className="font-semibold">Menu URL</h2>
        </div>
        <div className="mt-1 flex gap-2">
          <input
            value={menuUrl}
            readOnly
            className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
          />
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            {copied ? (
              <>
                <Check
                  size={16}
                  className="text-green-600 dark:text-green-400"
                />
                <span className="text-green-600 dark:text-green-400">
                  Copied!
                </span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>Copy URL</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((category) => {
          const categoryItems = items.filter(
            (item) => item.categoryId === category.id,
          );
          const isExpanded = expandedCategories.has(category.id);

          return (
            <div
              key={category.id}
              className="rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div
                onClick={() => toggleCategory(category.id)}
                className="flex cursor-pointer items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold">
                    {category.name}
                  </span>
                  <span className="text-xs text-zinc-400">
                    ({categoryItems.length})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCategory(category.id);
                    }}
                    className="rounded p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                  >
                    <Trash2 size={14} />
                  </button>
                  {isExpanded ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-zinc-200 dark:border-zinc-700">
                  {categoryItems.length === 0 ? (
                    <div className="p-8 text-center">
                      <p className="text-sm text-zinc-400">
                        No items in this category yet
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-zinc-100 dark:divide-zinc-700">
                      {categoryItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-4 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-700">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="h-full w-full rounded-lg object-cover"
                              />
                            ) : (
                              <ImageIcon size={20} className="text-zinc-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium">
                              {item.name}
                            </h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                              {item.description}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              ₱{item.price.toFixed(2)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openEditItemDialog(item)}
                              className="rounded p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-600"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(item.id)}
                              className="rounded p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="border-t border-zinc-200 p-4 dark:border-zinc-700">
                    <button
                      onClick={() => openAddItemDialog(category.id)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-zinc-300 py-3 text-sm font-medium text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-600 dark:text-zinc-400 dark:hover:border-zinc-500"
                    >
                      <Plus size={16} />
                      Add Item
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Dialog open={addCategoryDialog} onOpenChange={setAddCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Category</DialogTitle>
            <DialogDescription>
              Create a new category for your menu items
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Category Name
              </label>
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                placeholder="e.g., Main Dishes"
              />
            </div>
          </div>
          <DialogFooter>
            <button
              onClick={() => setAddCategoryDialog(false)}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAddCategory}
              className="rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)]"
            >
              Add Category
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={addItemDialog.open}
        onOpenChange={(open) =>
          setAddItemDialog({ open, categoryId: addItemDialog.categoryId })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Menu Item</DialogTitle>
            <DialogDescription>
              Add a new item to your menu
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Item Name
              </label>
              <input
                type="text"
                value={itemForm.name}
                onChange={(e) =>
                  setItemForm({ ...itemForm, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                placeholder="e.g., Adobo Rice Bowl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Description
              </label>
              <textarea
                value={itemForm.description}
                onChange={(e) =>
                  setItemForm({ ...itemForm, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                rows={3}
                placeholder="Describe your item..."
              />
            </div>
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Price (₱)
              </label>
              <input
                type="number"
                step="0.01"
                value={itemForm.price}
                onChange={(e) =>
                  setItemForm({ ...itemForm, price: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                placeholder="0.00"
              />
            </div>
          </div>
          <DialogFooter>
            <button
              onClick={() => setAddItemDialog({ open: false, categoryId: null })}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAddItem}
              className="rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)]"
            >
              Add Item
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={editItemDialog.open}
        onOpenChange={(open) =>
          setEditItemDialog({ open, item: editItemDialog.item })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Menu Item</DialogTitle>
            <DialogDescription>
              Update your menu item details
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Item Name
              </label>
              <input
                type="text"
                value={itemForm.name}
                onChange={(e) =>
                  setItemForm({ ...itemForm, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Description
              </label>
              <textarea
                value={itemForm.description}
                onChange={(e) =>
                  setItemForm({ ...itemForm, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                rows={3}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-zinc-700">
                Price (₱)
              </label>
              <input
                type="number"
                step="0.01"
                value={itemForm.price}
                onChange={(e) =>
                  setItemForm({ ...itemForm, price: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
              />
            </div>
          </div>
          <DialogFooter>
            <button
              onClick={() => setEditItemDialog({ open: false, item: null })}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              onClick={handleEditItem}
              className="rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)]"
            >
              Save Changes
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
