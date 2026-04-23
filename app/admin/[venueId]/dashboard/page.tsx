'use client';

import { use, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseStore } from '../../../lib/supabase-store';
import { MenuItem, Category, CafeSettings } from '../../../lib/types';
import { Pencil, Trash2, Plus, Save, X, Eye, EyeOff, ChevronDown, ChevronUp, Image as ImageIcon, GripVertical, Copy, CheckSquare, Square } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ImageUpload from '../../../components/ImageUpload';
import ImageGallery from '../../../components/ImageGallery';

interface SortableCategoryProps {
  id: string;
  cat: Category;
  catItems: MenuItem[];
  expanded: boolean;
  editingCatId: string | null;
  bulkMode: boolean;
  toggleCat: (id: string) => void;
  renameCategory: (id: string, name: string) => void;
  selectAllInCategory: (id: string) => void;
  duplicateCategory: (id: string) => void;
  setEditingCatId: (id: string | null) => void;
  deleteCategory: (id: string) => void;
  children: React.ReactNode;
}

function SortableCategory({
  id,
  cat,
  catItems,
  expanded,
  editingCatId,
  bulkMode,
  toggleCat,
  renameCategory,
  selectAllInCategory,
  duplicateCategory,
  setEditingCatId,
  deleteCategory,
  children,
}: SortableCategoryProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="rounded-xl border border-zinc-200 dark:border-zinc-700">
      <div className="flex items-start">
        <button {...listeners} className="cursor-grab active:cursor-grabbing p-3 text-zinc-400 hover:text-zinc-600">
          <GripVertical size={16} />
        </button>
        <button
          onClick={() => toggleCat(cat.id)}
          className="flex flex-1 items-center justify-between py-3 pr-4 text-left"
        >
          <div className="flex items-center gap-2">
            {editingCatId === cat.id ? (
              <input
                autoFocus
                defaultValue={cat.name}
                onBlur={(e) => renameCategory(cat.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') renameCategory(cat.id, (e.target as HTMLInputElement).value);
                }}
                className="rounded border border-zinc-300 px-2 py-1 text-sm font-semibold dark:border-zinc-600 dark:bg-zinc-700"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <span className="font-semibold">{cat.name}</span>
            )}
            <span className="text-xs text-zinc-400">({catItems.length})</span>
          </div>
          <div className="flex items-center gap-2">
            {bulkMode && catItems.length > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  selectAllInCategory(cat.id);
                }}
                className="rounded p-1 text-xs text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
              >
                Select all
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                duplicateCategory(cat.id);
              }}
              className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
              title="Duplicate category"
            >
              <Copy size={14} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditingCatId(cat.id);
              }}
              className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteCategory(cat.id);
              }}
              className="rounded p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={14} />
            </button>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </button>
      </div>
      {children}
    </div>
  );
}

function SortableItem({ id, children }: { id: string; children: React.ReactNode }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-700">
      <button {...listeners} className="cursor-grab active:cursor-grabbing p-1 text-zinc-400 hover:text-zinc-600">
        <GripVertical size={16} />
      </button>
      {children}
    </div>
  );
}

export default function AdminDashboard({ params }: { params: Promise<{ venueId: string }> }) {
  const { venueId } = use(params);
  const router = useRouter();
  
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<CafeSettings | null>(null);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({ soldOut: false, popular: false });
  const [newCategory, setNewCategory] = useState('');
  const [showCatAdd, setShowCatAdd] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showImageGallery, setShowImageGallery] = useState(false);
  const [imageTarget, setImageTarget] = useState<'new' | 'edit' | null>(null);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [bulkMode, setBulkMode] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const refresh = useCallback(async () => {
    if (!venueId) return;
    try {
      const [itemsData, categoriesData, settingsData] = await Promise.all([
        supabaseStore.getItems(venueId),
        supabaseStore.getCategories(venueId),
        supabaseStore.getSettings(venueId),
      ]);
      setItems(itemsData);
      setCategories(categoriesData);
      setSettings(settingsData);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    }
  }, [venueId]);

  useEffect(() => {
    if (venueId) {
      refresh().then(() => setLoading(false));
      const init: Record<string, boolean> = {};
      categories.forEach((c) => (init[c.id] = true));
      setExpandedCats(init);
    }
  }, [venueId, refresh]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
        <h2 className="font-semibold">Error</h2>
        <p className="mt-1 text-sm">{error}</p>
      </div>
    );
  }

  if (!settings || !venueId) return null;

  const toggleSoldOut = async (id: string) => {
    const next = items.map((i) => (i.id === id ? { ...i, soldOut: !i.soldOut } : i));
    setItems(next);
    await supabaseStore.saveItems(venueId!, next);
  };

  const togglePopular = async (id: string) => {
    const next = items.map((i) => (i.id === id ? { ...i, popular: !i.popular } : i));
    setItems(next);
    await supabaseStore.saveItems(venueId!, next);
  };

  const deleteItem = async (id: string) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    await supabaseStore.saveItems(venueId!, next);
  };

  const saveItem = async (item: MenuItem) => {
    const next = items.map((i) => (i.id === item.id ? item : i));
    setItems(next);
    await supabaseStore.saveItems(venueId!, next);
    setEditingItem(null);
  };

  const addItem = async () => {
    if (!newItem.name || !newItem.categoryId || newItem.price == null) return;
    const item: MenuItem = {
      id: crypto.randomUUID(),
      name: newItem.name,
      description: newItem.description || '',
      price: Number(newItem.price),
      categoryId: newItem.categoryId,
      image: newItem.image || '',
      soldOut: newItem.soldOut || false,
      popular: newItem.popular || false,
    };
    const next = [...items, item];
    setItems(next);
    await supabaseStore.saveItems(venueId!, next);
    setShowAdd(false);
    setNewItem({ soldOut: false, popular: false });
  };

  const addCategory = async () => {
    if (!newCategory.trim()) return;
    const cat: Category = { id: crypto.randomUUID(), name: newCategory.trim() };
    const next = [...categories, cat];
    setCategories(next);
    await supabaseStore.saveCategories(venueId!, next);
    setNewCategory('');
    setShowCatAdd(false);
    setExpandedCats((prev) => ({ ...prev, [cat.id]: true }));
  };

  const deleteCategory = async (id: string) => {
    const next = categories.filter((c) => c.id !== id);
    setCategories(next);
    await supabaseStore.saveCategories(venueId!, next);
    const nextItems = items.filter((i) => i.categoryId !== id);
    setItems(nextItems);
    await supabaseStore.saveItems(venueId!, nextItems);
  };

  const renameCategory = async (id: string, name: string) => {
    const next = categories.map((c) => (c.id === id ? { ...c, name } : c));
    setCategories(next);
    await supabaseStore.saveCategories(venueId!, next);
    setEditingCatId(null);
  };

  const updateSettings = async (patch: Partial<CafeSettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    await supabaseStore.saveSettings(venueId!, next);
  };

  const toggleCat = (id: string) => {
    setExpandedCats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCategoryDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = categories.findIndex((c) => c.id === active.id);
    const newIndex = categories.findIndex((c) => c.id === over.id);

    const reordered = arrayMove(categories, oldIndex, newIndex);
    setCategories(reordered);
    await supabaseStore.saveCategories(venueId!, reordered);
  };

  const handleItemDragEnd = async (event: DragEndEvent, categoryId: string) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const catItems = items.filter((i) => i.categoryId === categoryId);
    const oldIndex = catItems.findIndex((i) => i.id === active.id);
    const newIndex = catItems.findIndex((i) => i.id === over.id);

    const reordered = arrayMove(catItems, oldIndex, newIndex);
    const otherItems = items.filter((i) => i.categoryId !== categoryId);
    const allItems = [...otherItems, ...reordered];
    
    setItems(allItems);
    await supabaseStore.saveItems(venueId!, allItems);
  };

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  const selectAllInCategory = (categoryId: string) => {
    const catItems = items.filter((i) => i.categoryId === categoryId);
    setSelectedItems((prev) => {
      const next = new Set(prev);
      catItems.forEach((item) => next.add(item.id));
      return next;
    });
  };

  const deselectAll = () => {
    setSelectedItems(new Set());
  };

  const bulkDelete = async () => {
    if (selectedItems.size === 0) return;
    if (!confirm(`Delete ${selectedItems.size} item(s)?`)) return;

    await supabaseStore.bulkDeleteItems(venueId!, Array.from(selectedItems));
    await refresh();
    setSelectedItems(new Set());
  };

  const bulkChangeCategory = async (newCategoryId: string) => {
    if (selectedItems.size === 0) return;

    await supabaseStore.bulkUpdateItems(venueId!, Array.from(selectedItems), { categoryId: newCategoryId });
    await refresh();
    setSelectedItems(new Set());
  };

  const bulkToggleSoldOut = async (soldOut: boolean) => {
    if (selectedItems.size === 0) return;

    await supabaseStore.bulkUpdateItems(venueId!, Array.from(selectedItems), { soldOut });
    await refresh();
    setSelectedItems(new Set());
  };

  const duplicateItem = async (itemId: string) => {
    await supabaseStore.duplicateItem(venueId!, itemId);
    await refresh();
  };

  const duplicateCategory = async (categoryId: string) => {
    await supabaseStore.duplicateCategory(venueId!, categoryId);
    await refresh();
  };

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your menu, pricing, and availability.</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Cafe Name</label>
            <input
              value={settings.name}
              onChange={(e) => updateSettings({ name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Tagline</label>
            <input
              value={settings.tagline}
              onChange={(e) => updateSettings({ tagline: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Currency Symbol</label>
            <input
              value={settings.currency}
              onChange={(e) => updateSettings({ currency: e.target.value })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Template</label>
            <select
              value={settings.template}
              onChange={(e) => updateSettings({ template: e.target.value as any })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            >
              <option value="basic">Basic</option>
              <option value="modern">Modern</option>
              <option value="warm">Warm</option>
              <option value="elegant">Elegant</option>
              <option value="vibrant">Vibrant</option>
              <option value="minimalist">Minimalist</option>
              <option value="rustic">Rustic</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Font Family</label>
            <select
              value={settings.fontFamily || 'Inter'}
              onChange={(e) => updateSettings({ fontFamily: e.target.value as any })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            >
              <option value="Inter">Inter</option>
              <option value="Playfair Display">Playfair Display</option>
              <option value="Roboto">Roboto</option>
              <option value="Lora">Lora</option>
              <option value="Montserrat">Montserrat</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium uppercase text-zinc-400">Layout Style</label>
            <select
              value={settings.layoutStyle || 'list'}
              onChange={(e) => updateSettings({ layoutStyle: e.target.value as any })}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
            >
              <option value="list">List View</option>
              <option value="grid">Grid View</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Menu Items</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setBulkMode(!bulkMode);
                if (bulkMode) setSelectedItems(new Set());
              }}
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium ${
                bulkMode
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                  : 'border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700'
              }`}
            >
              {bulkMode ? <CheckSquare size={14} /> : <Square size={14} />} Bulk Edit
            </button>
            <button
              onClick={() => setShowAdd((s) => !s)}
              className="flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <Plus size={14} /> Add Item
            </button>
          </div>
        </div>

        {bulkMode && selectedItems.size > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20">
            <span className="text-sm font-medium text-blue-900 dark:text-blue-200">
              {selectedItems.size} selected
            </span>
            <button
              onClick={deselectAll}
              className="text-sm text-blue-700 underline hover:text-blue-900 dark:text-blue-300"
            >
              Deselect all
            </button>
            <div className="ml-auto flex gap-2">
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    bulkChangeCategory(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm dark:border-zinc-600 dark:bg-zinc-700"
              >
                <option value="">Move to category...</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <button
                onClick={() => bulkToggleSoldOut(true)}
                className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-700"
              >
                Mark Sold Out
              </button>
              <button
                onClick={() => bulkToggleSoldOut(false)}
                className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-700"
              >
                Mark Available
              </button>
              <button
                onClick={bulkDelete}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        )}

        {showAdd && (
          <div className="mb-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                placeholder="Name"
                value={newItem.name || ''}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              />
              <input
                placeholder="Price"
                type="number"
                step="0.01"
                value={newItem.price || ''}
                onChange={(e) => setNewItem({ ...newItem, price: parseFloat(e.target.value) })}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              />
              <select
                value={newItem.categoryId || ''}
                onChange={(e) => setNewItem({ ...newItem, categoryId: e.target.value })}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2">
                  <input
                    placeholder="Image URL (optional)"
                    value={newItem.image || ''}
                    onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                    className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageTarget('new');
                      setShowImageUpload(true);
                    }}
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                  >
                    <ImageIcon size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImageTarget('new');
                      setShowImageGallery(true);
                    }}
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                  >
                    Gallery
                  </button>
                </div>
                {newItem.image && (
                  <img src={newItem.image} alt="Preview" className="h-20 w-20 rounded-lg object-cover" />
                )}
              </div>
              <input
                placeholder="Description"
                value={newItem.description || ''}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 sm:col-span-2"
              />
              <div className="flex items-center gap-4 sm:col-span-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={newItem.soldOut || false}
                    onChange={(e) => setNewItem({ ...newItem, soldOut: e.target.checked })}
                  />
                  Sold Out
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={newItem.popular || false}
                    onChange={(e) => setNewItem({ ...newItem, popular: e.target.checked })}
                  />
                  Popular
                </label>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={addItem}
                className="flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
              >
                <Save size={14} /> Save
              </button>
              <button
                onClick={() => setShowAdd(false)}
                className="flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
              >
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        )}

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleCategoryDragEnd}>
          <SortableContext items={categories.map((c) => c.id)} strategy={verticalListSortingStrategy}>
            <div className="flex flex-col gap-4">
              {categories.map((cat) => {
                const catItems = items.filter((i) => i.categoryId === cat.id);
                const expanded = expandedCats[cat.id] ?? true;

                return (
                  <SortableCategory
                    key={cat.id}
                    id={cat.id}
                    cat={cat}
                    catItems={catItems}
                    expanded={expanded}
                    editingCatId={editingCatId}
                    bulkMode={bulkMode}
                    toggleCat={toggleCat}
                    renameCategory={renameCategory}
                    selectAllInCategory={selectAllInCategory}
                    duplicateCategory={duplicateCategory}
                    setEditingCatId={setEditingCatId}
                    deleteCategory={deleteCategory}
                  >
                    {expanded && (
                      <div className="border-t border-zinc-100 dark:border-zinc-700">
                        {catItems.length === 0 && (
                          <p className="px-4 py-3 text-sm text-zinc-400">No items in this category.</p>
                        )}
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={(event) => handleItemDragEnd(event, cat.id)}
                        >
                          <SortableContext items={catItems.map((i) => i.id)} strategy={verticalListSortingStrategy}>
                            {catItems.map((item) => (
                              <SortableItem key={item.id} id={item.id}>
                                {bulkMode && (
                                  <input
                                    type="checkbox"
                                    checked={selectedItems.has(item.id)}
                                    onChange={() => toggleItemSelection(item.id)}
                                    className="h-4 w-4 rounded border-zinc-300"
                                  />
                                )}
                                {editingItem?.id === item.id ? (
                          <div className="grid flex-1 gap-2 sm:grid-cols-2">
                            <input
                              value={editingItem.name}
                              onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                              className="rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-700"
                            />
                            <input
                              value={editingItem.price}
                              type="number"
                              step="0.01"
                              onChange={(e) => setEditingItem({ ...editingItem, price: parseFloat(e.target.value) })}
                              className="rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-700"
                            />
                            <input
                              value={editingItem.description}
                              onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                              className="rounded border border-zinc-200 px-2 py-1 text-sm sm:col-span-2"
                            />
                            <div className="flex flex-col gap-2 sm:col-span-2">
                              <div className="flex gap-2">
                                <input
                                  value={editingItem.image || ''}
                                  onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                                  className="flex-1 rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-700"
                                  placeholder="Image URL"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setImageTarget('edit');
                                    setShowImageUpload(true);
                                  }}
                                  className="rounded border border-zinc-200 px-2 py-1 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                                >
                                  <ImageIcon size={14} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setImageTarget('edit');
                                    setShowImageGallery(true);
                                  }}
                                  className="rounded border border-zinc-200 px-2 py-1 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                                >
                                  Gallery
                                </button>
                              </div>
                              {editingItem.image && (
                                <img src={editingItem.image} alt="Preview" className="h-16 w-16 rounded object-cover" />
                              )}
                            </div>
                            <div className="flex gap-2 sm:col-span-2">
                              <button
                                onClick={() => saveItem(editingItem)}
                                className="rounded bg-zinc-900 px-3 py-1.5 text-sm text-white dark:bg-white dark:text-zinc-900"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingItem(null)}
                                className="rounded border border-zinc-200 px-3 py-1.5 text-sm text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex flex-1 flex-col">
                              <div className="flex items-center justify-between">
                                <span className="font-medium">{item.name}</span>
                                <span className="text-sm font-semibold text-zinc-700">
                                  {settings.currency}{item.price.toFixed(2)}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-500">{item.description}</p>
                            </div>
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => duplicateItem(item.id)}
                                      className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                                      title="Duplicate item"
                                    >
                                      <Copy size={14} />
                                    </button>
                                    <button
                                      onClick={() => togglePopular(item.id)}
                                      className={`rounded p-1.5 ${item.popular ? 'bg-rose-100 text-rose-700' : 'text-zinc-400 hover:bg-zinc-100'}`}
                                      title="Toggle Popular"
                                    >
                                      <Eye size={14} />
                                    </button>
                                    <button
                                      onClick={() => toggleSoldOut(item.id)}
                                      className={`rounded p-1.5 ${item.soldOut ? 'bg-zinc-200 text-zinc-600' : 'text-zinc-400 hover:bg-zinc-100'}`}
                                      title="Toggle Sold Out"
                                    >
                                      {item.soldOut ? <EyeOff size={14} /> : <Eye size={14} />}
                                    </button>
                                    <button
                                      onClick={() => setEditingItem(item)}
                                      className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                                    >
                                      <Pencil size={14} />
                                    </button>
                                    <button
                                      onClick={() => deleteItem(item.id)}
                                      className="rounded p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </>
                              )}
                              </SortableItem>
                            ))}
                          </SortableContext>
                        </DndContext>
                      </div>
                    )}
                  </SortableCategory>
                );
              })}
            </div>
          </SortableContext>
        </DndContext>

        <div className="mt-4">
          {showCatAdd ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                placeholder="Category name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCategory()}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              />
              <button onClick={addCategory} className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-white dark:text-zinc-900">
                Add
              </button>
              <button onClick={() => setShowCatAdd(false)} className="rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-600 dark:border-zinc-600 dark:text-zinc-400">
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowCatAdd(true)}
              className="flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
            >
              <Plus size={14} /> Add Category
            </button>
          )}
        </div>
      </div>

      {showImageUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-700 dark:bg-zinc-800">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Upload Image</h3>
              <button
                onClick={() => {
                  setShowImageUpload(false);
                  setImageTarget(null);
                }}
                className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700"
              >
                <X size={20} />
              </button>
            </div>
            <ImageUpload
              venueId={venueId}
              onImageUploaded={(url, path) => {
                if (imageTarget === 'new') {
                  setNewItem({ ...newItem, image: url, imagePath: path });
                } else if (imageTarget === 'edit' && editingItem) {
                  setEditingItem({ ...editingItem, image: url, imagePath: path });
                }
                setShowImageUpload(false);
                setImageTarget(null);
              }}
            />
          </div>
        </div>
      )}

      {showImageGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-700 dark:bg-zinc-800">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Image Gallery</h3>
              <button
                onClick={() => {
                  setShowImageGallery(false);
                  setImageTarget(null);
                }}
                className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700"
              >
                <X size={20} />
              </button>
            </div>
            <ImageGallery
              venueId={venueId}
              selectedImage={imageTarget === 'new' ? newItem.image : editingItem?.image}
              onImageSelected={(url, path) => {
                if (imageTarget === 'new') {
                  setNewItem({ ...newItem, image: url, imagePath: path });
                } else if (imageTarget === 'edit' && editingItem) {
                  setEditingItem({ ...editingItem, image: url, imagePath: path });
                }
                setShowImageGallery(false);
                setImageTarget(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
