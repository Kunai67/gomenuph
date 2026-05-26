"use client";

import { useState } from "react";
import { MenuPage } from "../lib/types";
import { Plus, X, Pencil, Settings, GripVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  useSortable,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface MenuPageTabsProps {
  pages: MenuPage[];
  activePageId: string;
  onPageChange: (pageId: string) => void;
  onAddPage: (name: string) => void;
  onDeletePage: (pageId: string) => void;
  onRenamePage: (pageId: string, name: string) => void;
  onReorderPages: (pages: MenuPage[]) => void;
  onPageSettings: (pageId: string) => void;
}

function SortableTab({
  page,
  isActive,
  onClick,
  onRename,
  onDelete,
  onSettings,
}: {
  page: MenuPage;
  isActive: boolean;
  onClick: () => void;
  onRename: () => void;
  onDelete: () => void;
  onSettings: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: page.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-1"
    >
      <button
        {...listeners}
        {...attributes}
        className="cursor-grab active:cursor-grabbing p-1 text-zinc-400 hover:text-zinc-600"
      >
        <GripVertical size={14} />
      </button>
      <button
        onClick={onClick}
        className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
          isActive
            ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-t border-l border-r border-zinc-200 dark:border-zinc-700"
            : "bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-600"
        }`}
      >
        {page.name}
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className={`p-1 rounded text-zinc-400 hover:text-zinc-600 ${
              isActive ? "bg-white dark:bg-zinc-800" : "bg-zinc-100 dark:bg-zinc-700"
            }`}
          >
            <Settings size={14} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onRename}>
            <Pencil size={14} className="mr-2" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onSettings}>
            <Settings size={14} className="mr-2" />
            Page Settings
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={onDelete}
            className="text-red-600 focus:text-red-600 dark:text-red-400"
          >
            <X size={14} className="mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default function MenuPageTabs({
  pages,
  activePageId,
  onPageChange,
  onAddPage,
  onDeletePage,
  onRenamePage,
  onReorderPages,
  onPageSettings,
}: MenuPageTabsProps) {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showRenameDialog, setShowRenameDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [newPageName, setNewPageName] = useState("");
  const [renamingPageId, setRenamingPageId] = useState<string | null>(null);
  const [deletingPageId, setDeletingPageId] = useState<string | null>(null);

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
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = pages.findIndex((p) => p.id === active.id);
    const newIndex = pages.findIndex((p) => p.id === over.id);

    const reordered = arrayMove(pages, oldIndex, newIndex);
    onReorderPages(reordered);
  };

  const handleAddPage = () => {
    if (newPageName.trim()) {
      onAddPage(newPageName.trim());
      setNewPageName("");
      setShowAddDialog(false);
    }
  };

  const handleRenamePage = () => {
    if (renamingPageId && newPageName.trim()) {
      onRenamePage(renamingPageId, newPageName.trim());
      setNewPageName("");
      setRenamingPageId(null);
      setShowRenameDialog(false);
    }
  };

  const handleDeletePage = () => {
    if (deletingPageId) {
      onDeletePage(deletingPageId);
      setDeletingPageId(null);
      setShowDeleteDialog(false);
    }
  };

  const openRenameDialog = (pageId: string) => {
    const page = pages.find((p) => p.id === pageId);
    if (page) {
      setRenamingPageId(pageId);
      setNewPageName(page.name);
      setShowRenameDialog(true);
    }
  };

  const openDeleteDialog = (pageId: string) => {
    setDeletingPageId(pageId);
    setShowDeleteDialog(true);
  };

  return (
    <>
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-700 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={pages.map((p) => p.id)}
            strategy={horizontalListSortingStrategy}
          >
            {pages.map((page) => (
              <SortableTab
                key={page.id}
                page={page}
                isActive={page.id === activePageId}
                onClick={() => onPageChange(page.id)}
                onRename={() => openRenameDialog(page.id)}
                onDelete={() => openDeleteDialog(page.id)}
                onSettings={() => onPageSettings(page.id)}
              />
            ))}
          </SortableContext>
        </DndContext>
        <button
          onClick={() => setShowAddDialog(true)}
          className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <Plus size={14} />
          Add Page
        </button>
      </div>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Page</DialogTitle>
            <DialogDescription>
              Create a new page for your menu. You can organize different sections
              like "Food", "Drinks", "Desserts", etc.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Page Name</label>
              <input
                type="text"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddPage()}
                placeholder="e.g., Drinks, Desserts, Specials"
                className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800"
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowAddDialog(false);
                  setNewPageName("");
                }}
                className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPage}
                disabled={!newPageName.trim()}
                className="px-4 py-2 text-sm font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Page
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRenameDialog} onOpenChange={setShowRenameDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Page</DialogTitle>
            <DialogDescription>
              Enter a new name for this page.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Page Name</label>
              <input
                type="text"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleRenamePage()}
                className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800"
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowRenameDialog(false);
                  setNewPageName("");
                  setRenamingPageId(null);
                }}
                className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleRenamePage}
                disabled={!newPageName.trim()}
                className="px-4 py-2 text-sm font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Rename
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Page</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this page? All categories and items
              on this page will be unassigned.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => {
                setShowDeleteDialog(false);
                setDeletingPageId(null);
              }}
              className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleDeletePage}
              className="px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Delete Page
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
