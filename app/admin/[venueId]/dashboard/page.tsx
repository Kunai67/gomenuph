"use client";

import { v4 as uuidv4 } from "uuid";
import { use, useState, useEffect, useCallback, useMemo, memo } from "react";
import { useRouter } from "next/navigation";
import { supabaseStore } from "../../../lib/supabase-store";
import { createClient } from "../../../lib/supabase/client";
import { MenuItem, Category, CafeSettings, MenuPage } from "../../../lib/types";
import { deleteImage } from "../../../lib/image-utils";
import { toast } from "sonner";
import {
  Pencil,
  Trash2,
  Plus,
  X,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  GripVertical,
  Copy,
  CheckSquare,
  Square,
  HelpCircle,
  Check,
  MoreVertical,
  Star,
  StarOff,
  UtensilsCrossed,
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  DragEndEvent,
  TouchSensor,
  MouseSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ImageUpload from "../../../components/ImageUpload";
import ImageGallery from "../../../components/ImageGallery";
import ConfirmDialog from "../../../components/ConfirmDialog";
import AddMenuItemDialog from "../../../components/AddMenuItemDialog";
import AddCategoryDialog from "../../../components/AddCategoryDialog";
import MenuPageTabs from "../../../components/MenuPageTabs";
import PageSettingsDialog from "../../../components/PageSettingsDialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Toaster } from "@/components/ui/sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

const SortableCategory = memo(function SortableCategory({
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
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="rounded-xl border border-zinc-200 dark:border-zinc-700"
    >
      <div className="flex items-start">
        <button
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-3 text-zinc-400 hover:text-zinc-600"
        >
          <GripVertical size={16} />
        </button>
        <div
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
                  if (e.key === "Enter")
                    renameCategory(
                      cat.id,
                      (e.target as HTMLInputElement).value,
                    );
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
            <div className="hidden sm:flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateCategory(cat.id);
                      }}
                      className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                </TooltipTrigger>
                <TooltipContent>Duplicate category</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingCatId(cat.id);
                      }}
                      className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
                    >
                      <Pencil size={14} />
                    </button>
                  </div>
                </TooltipTrigger>
                <TooltipContent>Rename category</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCategory(cat.id);
                      }}
                      className="rounded p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </TooltipTrigger>
                <TooltipContent>Delete category</TooltipContent>
              </Tooltip>
            </div>
            <div className="sm:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
                  >
                    <MoreVertical size={14} />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateCategory(cat.id);
                    }}
                  >
                    <Copy size={14} className="mr-2" />
                    Duplicate category
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingCatId(cat.id);
                    }}
                  >
                    <Pencil size={14} className="mr-2" />
                    Rename category
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteCategory(cat.id);
                    }}
                    className="text-red-600 focus:text-red-600 dark:text-red-400"
                  >
                    <Trash2 size={14} className="mr-2" />
                    Delete category
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
});

const SortableItem = memo(function SortableItem({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-700"
    >
      <button
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-1 text-zinc-400 hover:text-zinc-600"
      >
        <GripVertical size={16} />
      </button>
      {children}
    </div>
  );
});

export default function AdminDashboard({
  params,
}: {
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = use(params);
  const router = useRouter();

  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<CafeSettings | null>(null);
  const [pages, setPages] = useState<MenuPage[]>([]);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [pageSettingsDialog, setPageSettingsDialog] = useState<{
    open: boolean;
    page: MenuPage | null;
  }>({ open: false, page: null });
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showAddCategoryDialog, setShowAddCategoryDialog] = useState(false);
  const [addDialogCategoryId, setAddDialogCategoryId] = useState<
    string | undefined
  >();
  const [dialogImageUrl, setDialogImageUrl] = useState<string | undefined>();
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showImageGallery, setShowImageGallery] = useState(false);
  const [imageTarget, setImageTarget] = useState<"new" | "edit" | null>(null);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [bulkMode, setBulkMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [deleteCategoryDialog, setDeleteCategoryDialog] = useState<{
    open: boolean;
    categoryId: string;
    itemCount: number;
  }>({ open: false, categoryId: "", itemCount: 0 });
  const [bulkDeleteDialog, setBulkDeleteDialog] = useState<{
    open: boolean;
    count: number;
  }>({ open: false, count: 0 });
  const [showHelpDialog, setShowHelpDialog] = useState(false);
  const [isDraggingOnContext, setIsDraggingOnContext] = useState(false);
  const [menuUrl, setMenuUrl] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [previewCopied, setPreviewCopied] = useState(false);
  const [isSavingItem, setIsSavingItem] = useState(false);
  const [isAddingItem, setIsAddingItem] = useState(false);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 0,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 0,
      },
    }),
  );

  const refresh = useCallback(async () => {
    if (!venueId) return;
    try {
      const [itemsData, categoriesData, settingsData, pagesData] =
        await Promise.all([
          supabaseStore.getItems(venueId),
          supabaseStore.getCategories(venueId),
          supabaseStore.getSettings(venueId),
          supabaseStore.getMenuPages(venueId),
        ]);
      setItems(itemsData);
      setCategories(categoriesData);
      setSettings(settingsData);
      setPages(pagesData);
      if (pagesData.length > 0 && !activePageId) {
        setActivePageId(pagesData[0].id);
      }
    } catch (err) {
      setError("Failed to load data");
      console.error(err);
    }
  }, [venueId, activePageId]);

  const copyToClipboard = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(menuUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = menuUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          document.execCommand("copy");
        } catch (err) {
          console.error("Fallback copy failed:", err);
        }
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }, [menuUrl]);

  const copyPreviewToClipboard = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(previewUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = previewUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          document.execCommand("copy");
        } catch (err) {
          console.error("Fallback copy failed:", err);
        }
        document.body.removeChild(textArea);
      }
      setPreviewCopied(true);
      setTimeout(() => setPreviewCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }, [previewUrl]);

  useEffect(() => {
    if (venueId) {
      refresh().then(() => setLoading(false));
      const init: Record<string, boolean> = {};
      categories.forEach((c) => (init[c.id] = true));
      setExpandedCats(init);
    }
  }, [venueId, refresh]);

  useEffect(() => {
    const fetchMenuUrl = async () => {
      try {
        const supabase = createClient();
        const { data, error: fetchError } = await supabase
          .from("venues")
          .select("slug")
          .eq("id", venueId)
          .single();

        if (fetchError) throw fetchError;
        if (!data?.slug) return;

        if (typeof window !== "undefined") {
          const menuUrlValue = new URL(
            `/menu/${data.slug}`,
            window.location.origin,
          ).toString();
          const previewUrlValue = new URL(
            `/preview/${data.slug}`,
            window.location.origin,
          ).toString();
          setMenuUrl(menuUrlValue);
          setPreviewUrl(previewUrlValue);
        }
      } catch (err) {
        console.error("Failed to fetch menu URL:", err);
      }
    };
    if (venueId) {
      fetchMenuUrl();
    }
  }, [venueId]);

  const toggleSoldOut = useCallback(
    async (id: string) => {
      const next = items.map((i) =>
        i.id === id ? { ...i, soldOut: !i.soldOut } : i,
      );
      setItems(next);
      setSaving(true);
      await supabaseStore.saveItems(venueId!, next);
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    },
    [items, venueId],
  );

  const togglePopular = useCallback(
    async (id: string) => {
      const next = items.map((i) =>
        i.id === id ? { ...i, popular: !i.popular } : i,
      );
      setItems(next);
      setSaving(true);
      await supabaseStore.saveItems(venueId!, next);
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    },
    [items, venueId],
  );

  const deleteItem = useCallback(
    async (id: string) => {
      const next = items.filter((i) => i.id !== id);
      setItems(next);
      setSaving(true);
      await supabaseStore.saveItems(venueId!, next);
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    },
    [items, venueId],
  );

  const saveItem = useCallback(
    async (item: MenuItem) => {
      setIsSavingItem(true);
      const next = items.map((i) => (i.id === item.id ? item : i));
      setItems(next);
      setEditingItem(null);
      try {
        await supabaseStore.saveItems(venueId!, next);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
      } catch (error) {
        console.error("Failed to save item:", error);
      } finally {
        setIsSavingItem(false);
      }
    },
    [items, venueId],
  );

  const addItem = useCallback(
    async (item: MenuItem) => {
      setIsAddingItem(true);
      const next = [...items, item];
      setItems(next);
      try {
        await supabaseStore.saveItems(venueId!, next);
        toast.success("Item added successfully!");
      } catch (error) {
        console.error("Failed to add item:", error);
        toast.error("Failed to add item");
        setItems(items);
      } finally {
        setIsAddingItem(false);
        setShowAddDialog(false);
        setDialogImageUrl(undefined);
        setAddDialogCategoryId(undefined);
      }
    },
    [items, venueId],
  );

  const addCategory = useCallback(
    async (name: string) => {
      const cat: Category = {
        id: uuidv4(),
        name,
        pageId: activePageId || undefined,
      };
      const next = [...categories, cat];
      setCategories(next);
      setExpandedCats((prev) => ({ ...prev, [cat.id]: true }));
      
      supabaseStore.saveCategories(venueId!, next)
        .then(() => {
          toast.success("Category added successfully!");
        })
        .catch((error) => {
          console.error("Failed to add category:", error);
          toast.error("Failed to add category");
          setCategories(categories);
        });
    },
    [categories, venueId, activePageId],
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      const categoryItems = items.filter((i) => i.categoryId === id);
      const itemCount = categoryItems.length;
      setDeleteCategoryDialog({ open: true, categoryId: id, itemCount });
    },
    [items],
  );

  const confirmDeleteCategory = useCallback(async () => {
    const { categoryId } = deleteCategoryDialog;
    const next = categories.filter((c) => c.id !== categoryId);
    setCategories(next);
    setSaving(true);
    await supabaseStore.saveCategories(venueId!, next);
    const nextItems = items.filter((i) => i.categoryId !== categoryId);
    setItems(nextItems);
    await supabaseStore.saveItems(venueId!, nextItems);
    setSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  }, [categories, deleteCategoryDialog, items, venueId]);

  const renameCategory = useCallback(
    async (id: string, name: string) => {
      const next = categories.map((c) => (c.id === id ? { ...c, name } : c));
      setCategories(next);
      setSaving(true);
      await supabaseStore.saveCategories(venueId!, next);
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
      setEditingCatId(null);
    },
    [categories, venueId],
  );

  const toggleCat = useCallback((id: string) => {
    setExpandedCats((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleCategoryDragStart = useCallback(async (event: DragEndEvent) => {
    setIsDraggingOnContext(true);
  }, []);

  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => cat.pageId === activePageId);
  }, [categories, activePageId]);

  const handleCategoryDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      const oldIndex = filteredCategories.findIndex((c) => c.id === active.id);
      const newIndex = filteredCategories.findIndex((c) => c.id === over.id);

      const reorderedFiltered = arrayMove(
        filteredCategories,
        oldIndex,
        newIndex,
      );
      const otherCategories = categories.filter(
        (c) => c.pageId !== activePageId,
      );
      const allCategories = [...otherCategories, ...reorderedFiltered];

      setCategories(allCategories);
      setIsDraggingOnContext(false);
      await supabaseStore.saveCategories(venueId!, allCategories);
    },
    [filteredCategories, categories, activePageId, venueId],
  );

  const handleItemDragEnd = useCallback(
    async (event: DragEndEvent, categoryId: string) => {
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
    },
    [items, venueId],
  );

  const toggleItemSelection = useCallback((itemId: string) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  }, []);

  const selectAllInCategory = useCallback(
    (categoryId: string) => {
      const catItems = items.filter((i) => i.categoryId === categoryId);
      setSelectedItems((prev) => {
        const next = new Set(prev);
        catItems.forEach((item) => next.add(item.id));
        return next;
      });
    },
    [items],
  );

  const deselectAll = useCallback(() => {
    setSelectedItems(new Set());
  }, []);

  const bulkDelete = useCallback(async () => {
    if (selectedItems.size === 0) return;
    setBulkDeleteDialog({ open: true, count: selectedItems.size });
  }, [selectedItems.size]);

  const confirmBulkDelete = useCallback(async () => {
    await supabaseStore.bulkDeleteItems(venueId!, Array.from(selectedItems));
    await refresh();
    setSelectedItems(new Set());
  }, [venueId, selectedItems, refresh]);

  const bulkChangeCategory = useCallback(
    async (newCategoryId: string) => {
      if (selectedItems.size === 0) return;

      const itemsToUpdate = Array.from(selectedItems);
      const updatedItems = items.map((item) =>
        itemsToUpdate.includes(item.id)
          ? { ...item, categoryId: newCategoryId }
          : item,
      );
      setItems(updatedItems);
      setSelectedItems(new Set());

      await supabaseStore.bulkUpdateItems(venueId!, itemsToUpdate, {
        categoryId: newCategoryId,
      });
    },
    [selectedItems, items, venueId],
  );

  const bulkToggleSoldOut = useCallback(
    async (soldOut: boolean) => {
      if (selectedItems.size === 0) return;

      const itemsToUpdate = Array.from(selectedItems);
      const updatedItems = items.map((item) =>
        itemsToUpdate.includes(item.id) ? { ...item, soldOut } : item,
      );
      setItems(updatedItems);
      setSelectedItems(new Set());

      await supabaseStore.bulkUpdateItems(venueId!, itemsToUpdate, {
        soldOut,
      });
    },
    [selectedItems, items, venueId],
  );

  const duplicateItem = useCallback(
    async (itemId: string) => {
      await supabaseStore.duplicateItem(venueId!, itemId);
      await refresh();
    },
    [venueId, refresh],
  );

  const duplicateCategory = useCallback(
    async (categoryId: string) => {
      await supabaseStore.duplicateCategory(venueId!, categoryId);
      await refresh();
    },
    [venueId, refresh],
  );

  const itemsByCategory = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    items.forEach((item) => {
      const catItems = map.get(item.categoryId) || [];
      catItems.push(item);
      map.set(item.categoryId, catItems);
    });
    return map;
  }, [items]);

  const handleAddPage = useCallback(
    async (name: string) => {
      const newId = await supabaseStore.createMenuPage(venueId!, name);
      await refresh();
      setActivePageId(newId);
    },
    [venueId, refresh],
  );

  const handleDeletePage = useCallback(
    async (pageId: string) => {
      await supabaseStore.deleteMenuPage(venueId!, pageId);
      await refresh();
      if (activePageId === pageId && pages.length > 1) {
        const remainingPages = pages.filter((p) => p.id !== pageId);
        setActivePageId(remainingPages[0]?.id || null);
      }
    },
    [venueId, refresh, activePageId, pages],
  );

  const handleRenamePage = useCallback(
    async (pageId: string, name: string) => {
      await supabaseStore.updateMenuPage(pageId, { name });
      await refresh();
    },
    [refresh],
  );

  const handleReorderPages = useCallback(
    async (reorderedPages: MenuPage[]) => {
      setPages(reorderedPages);
      await supabaseStore.saveMenuPages(venueId!, reorderedPages);
    },
    [venueId],
  );

  const handlePageSettings = useCallback(
    (pageId: string) => {
      const page = pages.find((p) => p.id === pageId);
      if (page) {
        setPageSettingsDialog({ open: true, page });
      }
    },
    [pages],
  );

  const handleSavePageSettings = useCallback(
    async (updates: Partial<MenuPage>) => {
      if (pageSettingsDialog.page) {
        await supabaseStore.updateMenuPage(pageSettingsDialog.page.id, updates);
        await refresh();
      }
    },
    [pageSettingsDialog.page, refresh],
  );

  const handleEditItemName = useCallback((value: string) => {
    setEditingItem((prev) => (prev ? { ...prev, name: value } : null));
  }, []);

  const handleEditItemPrice = useCallback((value: string) => {
    setEditingItem((prev) =>
      prev ? { ...prev, price: parseFloat(value) } : null,
    );
  }, []);

  const handleEditItemDescription = useCallback((value: string) => {
    setEditingItem((prev) => (prev ? { ...prev, description: value } : null));
  }, []);

  const handleEditItemImage = useCallback((value: string) => {
    setEditingItem((prev) => (prev ? { ...prev, image: value } : null));
  }, []);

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

  return (
    <TooltipProvider>
      <Toaster />
      <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold">Dashboard</h1>
                <p className="mt-1 text-sm text-zinc-500">
                  Manage your menu, pricing, and availability.
                </p>
              </div>
              {saving && (
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600"></div>
                  Saving...
                </div>
              )}
              {saveSuccess && (
                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                  <Check size={16} />
                  Saved
                </div>
              )}
            </div>
          </div>
          <div className="mb-4">
            <div className="flex items-center gap-2">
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
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold">Preview URL</h2>
            </div>
            <div className="mt-1 flex gap-2">
              <input
                value={previewUrl}
                readOnly
                className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              />
              <button
                onClick={copyPreviewToClipboard}
                className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                {previewCopied ? (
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
          {pages.length > 0 && (
            <MenuPageTabs
              pages={pages}
              activePageId={activePageId || ""}
              onPageChange={setActivePageId}
              onAddPage={handleAddPage}
              onDeletePage={handleDeletePage}
              onRenamePage={handleRenamePage}
              onReorderPages={handleReorderPages}
              onPageSettings={handlePageSettings}
            />
          )}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold">Menu Items</h2>
              <button
                onClick={() => setShowHelpDialog(true)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
                title="Help"
              >
                <HelpCircle size={16} />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  setBulkMode(!bulkMode);
                  if (bulkMode) setSelectedItems(new Set());
                }}
                className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium ${
                  bulkMode
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                    : "border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                {bulkMode ? <CheckSquare size={14} /> : <Square size={14} />}{" "}
                Bulk Edit
              </button>
              <button
                onClick={() => setShowAddDialog(true)}
                className="hidden md:flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                <Plus size={14} /> Add Item
              </button>
              <button
                onClick={() => setShowAddCategoryDialog(true)}
                className="hidden md:flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
              >
                <Plus size={14} /> Add Category
              </button>
            </div>
          </div>
          <div className="sm:hidden mb-4 flex items-center justify-end">
            <div className="flex flex-wrap items-center gap-2 justify-between">
              <button
                onClick={() => setShowAddDialog(true)}
                className="flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                <Plus size={14} /> Add Item
              </button>
              <button
                onClick={() => setShowAddCategoryDialog(true)}
                className="flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
              >
                <Plus size={14} /> Add Category
              </button>
            </div>
          </div>

          {bulkMode && selectedItems.size > 0 && (
            <div className="fixed bottom-0 left-0 right-0 lg:right-auto lg:translate-x-1/2 z-10 mx-2 lg:mx-0 rounded-lg border border-blue-200 bg-blue-50 p-2 lg:p-3 shadow-md dark:border-blue-800 dark:bg-blue-900/20">
              {/* Mobile: Vertical Stack */}
              <div className="flex flex-col gap-2 lg:hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-blue-900 dark:text-blue-200">
                    {selectedItems.size} selected
                  </span>
                  <button
                    onClick={deselectAll}
                    className="text-xs text-blue-700 underline hover:text-blue-900 dark:text-blue-300"
                  >
                    Deselect all
                  </button>
                </div>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      bulkChangeCategory(e.target.value);
                      e.target.value = "";
                    }
                  }}
                  className="w-full rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                >
                  <option value="">Move to Category...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={() => bulkToggleSoldOut(true)}
                    className="flex-1 rounded-lg border border-orange-200 bg-orange-50 px-2 py-1.5 text-xs text-orange-700 hover:bg-orange-100 dark:border-orange-800 dark:bg-orange-900/30 dark:text-orange-300 dark:hover:bg-orange-900/50"
                  >
                    Mark Sold Out
                  </button>
                  <button
                    onClick={() => bulkToggleSoldOut(false)}
                    className="flex-1 rounded-lg border border-green-200 bg-green-50 px-2 py-1.5 text-xs text-green-700 hover:bg-green-100 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300 dark:hover:bg-green-900/50"
                  >
                    Mark Available
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={bulkDelete}
                    className="flex-1 rounded-lg bg-red-600 px-2 py-1.5 text-xs text-white hover:bg-red-700 flex items-center justify-center gap-1"
                  >
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                  <button
                    onClick={() => {
                      setBulkMode(!bulkMode);
                      if (bulkMode) setSelectedItems(new Set());
                    }}
                    className="flex-1 rounded-lg bg-blue-600 px-2 py-1.5 text-xs text-white hover:bg-blue-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>

              {/* Desktop: Original Horizontal Layout */}
              <div className="hidden lg:flex lg:flex-wrap lg:items-center lg:gap-2">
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
                        e.target.value = "";
                      }
                    }}
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                  >
                    <option value="">Move to Category...</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => bulkToggleSoldOut(true)}
                    className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm text-orange-700 hover:bg-orange-100 dark:border-orange-800 dark:bg-orange-900/30 dark:text-orange-300 dark:hover:bg-orange-900/50"
                  >
                    Mark Sold Out
                  </button>
                  <button
                    onClick={() => bulkToggleSoldOut(false)}
                    className="rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-sm text-green-700 hover:bg-green-100 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300 dark:hover:bg-green-900/50"
                  >
                    Mark Available
                  </button>
                  <button
                    onClick={bulkDelete}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                  >
                    <Trash2 size={14} />
                  </button>
                  <button
                    onClick={() => {
                      setBulkMode(!bulkMode);
                      if (bulkMode) setSelectedItems(new Set());
                    }}
                    className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleCategoryDragStart}
            onDragEnd={handleCategoryDragEnd}
          >
            <SortableContext
              items={filteredCategories.map((c) => c.id)}
              strategy={verticalListSortingStrategy}
            >
              <div
                className="flex flex-col gap-4"
                style={{
                  touchAction: isDraggingOnContext ? "none" : "initial",
                }}
              >
                {filteredCategories.map((cat) => {
                  const catItems = itemsByCategory.get(cat.id) || [];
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
                            <p className="px-4 py-3 text-sm text-zinc-400">
                              No items in this category.
                            </p>
                          )}
                          <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={(event) =>
                              handleItemDragEnd(event, cat.id)
                            }
                          >
                            <SortableContext
                              items={catItems.map((i) => i.id)}
                              strategy={verticalListSortingStrategy}
                            >
                              {catItems.map((item) => (
                                <SortableItem key={item.id} id={item.id}>
                                  {bulkMode && (
                                    <Checkbox
                                      checked={selectedItems.has(item.id)}
                                      onCheckedChange={() =>
                                        toggleItemSelection(item.id)
                                      }
                                    />
                                  )}
                                  {editingItem?.id === item.id ? (
                                    <div className="grid flex-1 gap-2 sm:grid-cols-2">
                                      <input
                                        value={editingItem.name}
                                        onChange={(e) =>
                                          handleEditItemName(e.target.value)
                                        }
                                        className="rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-700"
                                      />
                                      <input
                                        value={editingItem.price}
                                        type="number"
                                        step="0.01"
                                        onChange={(e) =>
                                          handleEditItemPrice(e.target.value)
                                        }
                                        className="rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-700"
                                      />
                                      <input
                                        value={editingItem.description}
                                        onChange={(e) =>
                                          handleEditItemDescription(
                                            e.target.value,
                                          )
                                        }
                                        className="rounded border border-zinc-200 px-2 py-1 text-sm sm:col-span-2"
                                      />
                                      <div className="flex flex-col gap-2 sm:col-span-2">
                                        {!editingItem.image ? (
                                          <div className="flex gap-2">
                                            <input
                                              value={editingItem.image || ""}
                                              onChange={(e) =>
                                                handleEditItemImage(
                                                  e.target.value,
                                                )
                                              }
                                              className="flex-1 rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-700"
                                              placeholder="Image URL (optional)"
                                            />
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setImageTarget("edit");
                                                setShowImageUpload(true);
                                              }}
                                              className="rounded border border-zinc-200 px-2 py-1 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                                            >
                                              <ImageIcon size={14} />
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setImageTarget("edit");
                                                setShowImageGallery(true);
                                              }}
                                              className="rounded border border-zinc-200 px-2 py-1 text-sm hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-700"
                                            >
                                              Gallery
                                            </button>
                                          </div>
                                        ) : (
                                          <div className="flex flex-col gap-2">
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
                                                onClick={async () => {
                                                  if (editingItem.imagePath) {
                                                    try {
                                                      await deleteImage(
                                                        editingItem.imagePath,
                                                      );
                                                    } catch (error) {
                                                      console.error(
                                                        "Failed to delete image:",
                                                        error,
                                                      );
                                                    }
                                                  }
                                                  handleEditItemImage("");
                                                }}
                                                className="flex-1 rounded border border-red-200 px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
                                              >
                                                Remove
                                              </button>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                      <div className="flex gap-2 sm:col-span-2">
                                        <button
                                          onClick={() => saveItem(editingItem)}
                                          disabled={isSavingItem}
                                          className="rounded bg-zinc-900 px-3 py-1.5 text-sm text-white dark:bg-white dark:text-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                        >
                                          {isSavingItem && (
                                            <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent dark:border-zinc-900 dark:border-t-transparent"></div>
                                          )}
                                          Save
                                        </button>
                                        <button
                                          onClick={() => setEditingItem(null)}
                                          disabled={isSavingItem}
                                          className="rounded border border-zinc-200 px-3 py-1.5 text-sm text-zinc-600 dark:border-zinc-600 dark:text-zinc-400 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                          Cancel
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <div className="flex flex-1 items-center gap-3">
                                        {item.image ? (
                                          <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-10 w-10 rounded object-cover shrink-0"
                                          />
                                        ) : settings?.logoUrl ? (
                                          <img
                                            src={settings.logoUrl}
                                            alt="Cafe logo"
                                            className="h-10 w-10 rounded object-cover shrink-0"
                                          />
                                        ) : (
                                          <div className="h-10 w-10 rounded bg-zinc-200 dark:bg-zinc-700 shrink-0 flex items-center justify-center">
                                            <UtensilsCrossed size={20} className="text-zinc-400 dark:text-zinc-500" />
                                          </div>
                                        )}
                                        <div className="flex flex-1 flex-col min-w-0">
                                          <div className="flex items-center justify-between">
                                            <span className="font-medium truncate">
                                              {item.name}
                                            </span>
                                            <span className="text-sm font-semibold shrink-0 ml-2">
                                              {settings.currency}
                                              {item.price.toFixed(2)}
                                            </span>
                                          </div>
                                          <p className="text-xs text-zinc-500 line-clamp-2 break-words">
                                            {item.description}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <div className="hidden sm:flex items-center gap-1">
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <div>
                                                <button
                                                  onClick={() =>
                                                    duplicateItem(item.id)
                                                  }
                                                  className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
                                                >
                                                  <Copy size={14} />
                                                </button>
                                              </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                              Duplicate item
                                            </TooltipContent>
                                          </Tooltip>
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <div>
                                                <button
                                                  onClick={() =>
                                                    togglePopular(item.id)
                                                  }
                                                  className={`rounded p-1.5 ${item.popular ? "bg-rose-100 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400" : "text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"}`}
                                                >
                                                  {item.popular ? (
                                                    <Star size={14} />
                                                  ) : (
                                                    <StarOff size={14} />
                                                  )}
                                                </button>
                                              </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                              {item.popular
                                                ? "Remove from popular"
                                                : "Mark as popular"}
                                            </TooltipContent>
                                          </Tooltip>
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <div>
                                                <button
                                                  onClick={() =>
                                                    toggleSoldOut(item.id)
                                                  }
                                                  className={`rounded p-1.5 ${item.soldOut ? "bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-400" : "text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"}`}
                                                >
                                                  {item.soldOut ? (
                                                    <EyeOff size={14} />
                                                  ) : (
                                                    <Eye size={14} />
                                                  )}
                                                </button>
                                              </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                              {item.soldOut
                                                ? "Mark as available"
                                                : "Mark as sold out"}
                                            </TooltipContent>
                                          </Tooltip>
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <div>
                                                <button
                                                  onClick={() =>
                                                    setEditingItem(item)
                                                  }
                                                  className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700"
                                                >
                                                  <Pencil size={14} />
                                                </button>
                                              </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                              Edit item
                                            </TooltipContent>
                                          </Tooltip>
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <div>
                                                <button
                                                  onClick={() =>
                                                    deleteItem(item.id)
                                                  }
                                                  className="rounded p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                                                >
                                                  <Trash2 size={14} />
                                                </button>
                                              </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                              Delete item
                                            </TooltipContent>
                                          </Tooltip>
                                        </div>
                                        <div className="sm:hidden">
                                          <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                              <button className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700">
                                                <MoreVertical size={14} />
                                              </button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                              <DropdownMenuItem
                                                onClick={() =>
                                                  duplicateItem(item.id)
                                                }
                                              >
                                                <Copy
                                                  size={14}
                                                  className="mr-2"
                                                />
                                                Duplicate item
                                              </DropdownMenuItem>
                                              <DropdownMenuItem
                                                onClick={() =>
                                                  togglePopular(item.id)
                                                }
                                              >
                                                <Eye
                                                  size={14}
                                                  className="mr-2"
                                                />
                                                {item.popular
                                                  ? "Remove from popular"
                                                  : "Mark as popular"}
                                              </DropdownMenuItem>
                                              <DropdownMenuItem
                                                onClick={() =>
                                                  toggleSoldOut(item.id)
                                                }
                                              >
                                                {item.soldOut ? (
                                                  <EyeOff
                                                    size={14}
                                                    className="mr-2"
                                                  />
                                                ) : (
                                                  <Eye
                                                    size={14}
                                                    className="mr-2"
                                                  />
                                                )}
                                                {item.soldOut
                                                  ? "Mark as available"
                                                  : "Mark as sold out"}
                                              </DropdownMenuItem>
                                              <DropdownMenuItem
                                                onClick={() =>
                                                  setEditingItem(item)
                                                }
                                              >
                                                <Pencil
                                                  size={14}
                                                  className="mr-2"
                                                />
                                                Edit item
                                              </DropdownMenuItem>
                                              <DropdownMenuItem
                                                onClick={() =>
                                                  deleteItem(item.id)
                                                }
                                                className="text-red-600 focus:text-red-600 dark:text-red-400"
                                              >
                                                <Trash2
                                                  size={14}
                                                  className="mr-2"
                                                />
                                                Delete item
                                              </DropdownMenuItem>
                                            </DropdownMenuContent>
                                          </DropdownMenu>
                                        </div>
                                      </div>
                                    </>
                                  )}
                                </SortableItem>
                              ))}
                            </SortableContext>
                          </DndContext>
                          {expanded && (
                            <div className="border-t border-zinc-100 px-4 py-3 dark:border-zinc-700">
                              <button
                                onClick={() => {
                                  setAddDialogCategoryId(cat.id);
                                  setShowAddDialog(true);
                                }}
                                className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
                                title="Add item to this category"
                              >
                                <Plus size={14} />
                                Add Item
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </SortableCategory>
                  );
                })}
              </div>
            </SortableContext>
          </DndContext>
        </div>

        <Dialog open={showImageUpload} onOpenChange={setShowImageUpload}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Image</DialogTitle>
              <DialogDescription>
                Upload a new image for your menu item
              </DialogDescription>
            </DialogHeader>
            <ImageUpload
              venueId={venueId}
              onImageUploaded={(url, path) => {
                if (imageTarget === "new") {
                  setDialogImageUrl(url);
                } else if (imageTarget === "edit" && editingItem) {
                  setEditingItem({
                    ...editingItem,
                    image: url,
                    imagePath: path,
                  });
                }
                setShowImageUpload(false);
                setImageTarget(null);
              }}
            />
          </DialogContent>
        </Dialog>

        <Dialog open={showImageGallery} onOpenChange={setShowImageGallery}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Image Gallery</DialogTitle>
              <DialogDescription>
                Select an image from your uploaded images
              </DialogDescription>
            </DialogHeader>
            <ImageGallery
              venueId={venueId}
              selectedImage={
                imageTarget === "new" ? dialogImageUrl : editingItem?.image
              }
              onImageSelected={(url, path) => {
                if (imageTarget === "new") {
                  setDialogImageUrl(url);
                } else if (imageTarget === "edit" && editingItem) {
                  setEditingItem({
                    ...editingItem,
                    image: url,
                    imagePath: path,
                  });
                }
                setShowImageGallery(false);
                setImageTarget(null);
              }}
            />
          </DialogContent>
        </Dialog>

        <ConfirmDialog
          open={deleteCategoryDialog.open}
          onClose={() =>
            setDeleteCategoryDialog({
              open: false,
              categoryId: "",
              itemCount: 0,
            })
          }
          onConfirm={confirmDeleteCategory}
          title="Delete Category"
          description={
            deleteCategoryDialog.itemCount > 0
              ? `⚠️ Warning: This will delete the category and all ${deleteCategoryDialog.itemCount} item(s) inside it. This action cannot be undone. Are you sure?`
              : "Are you sure you want to delete this category?"
          }
          confirmText="Delete"
          variant="destructive"
        />

        <ConfirmDialog
          open={bulkDeleteDialog.open}
          onClose={() => setBulkDeleteDialog({ open: false, count: 0 })}
          onConfirm={confirmBulkDelete}
          title="Delete Items"
          description={`Delete ${bulkDeleteDialog.count} item(s)?`}
          confirmText="Delete"
          variant="destructive"
        />

        <Dialog open={showHelpDialog} onOpenChange={setShowHelpDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Menu Management Help</DialogTitle>
              <DialogDescription>
                Learn how to manage your menu items efficiently
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <GripVertical size={16} className="text-zinc-400" />
                  Drag and Drop
                </h4>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Use the grip icon (
                  <GripVertical size={12} className="inline" />) to drag and
                  reorder categories and menu items within each category. Simply
                  click and hold the grip icon, then drag to your desired
                  position.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <CheckSquare size={16} className="text-zinc-400" />
                  Bulk Edit
                </h4>
                <p className="text-zinc-600 dark:text-zinc-400 mb-2">
                  Click the "Bulk Edit" button to enable bulk operations. Once
                  enabled, you can:
                </p>
                <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-400 ml-2">
                  <li>Select multiple items using checkboxes</li>
                  <li>Use "Select all" to select all items in a category</li>
                  <li>Move selected items to a different category</li>
                  <li>Mark selected items as sold out or available</li>
                  <li>Delete multiple items at once</li>
                </ul>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <AddMenuItemDialog
          open={showAddDialog}
          onOpenChange={setShowAddDialog}
          categories={categories}
          onAddItem={addItem}
          onShowImageUpload={() => {
            setImageTarget("new");
            setShowImageUpload(true);
          }}
          onShowImageGallery={() => {
            setImageTarget("new");
            setShowImageGallery(true);
          }}
          preselectedCategoryId={addDialogCategoryId}
          imageUrl={dialogImageUrl}
          isAdding={isAddingItem}
        />

        <AddCategoryDialog
          open={showAddCategoryDialog}
          onOpenChange={setShowAddCategoryDialog}
          onAddCategory={addCategory}
        />

        <PageSettingsDialog
          page={pageSettingsDialog.page}
          open={pageSettingsDialog.open}
          onOpenChange={(open) => setPageSettingsDialog({ open, page: null })}
          onSave={handleSavePageSettings}
        />
      </div>
    </TooltipProvider>
  );
}
