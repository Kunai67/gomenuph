"use client";

import { useState, useEffect } from "react";
import { MenuPage } from "../lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PageSettingsDialogProps {
  page: MenuPage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updates: Partial<MenuPage>) => void;
}

export default function PageSettingsDialog({
  page,
  open,
  onOpenChange,
  onSave,
}: PageSettingsDialogProps) {
  const [useCustomTheme, setUseCustomTheme] = useState(false);
  const [foregroundColor, setForegroundColor] = useState("");
  const [backgroundColor, setBackgroundColor] = useState("");

  useEffect(() => {
    if (page) {
      setUseCustomTheme(page.useCustomTheme || false);
      setForegroundColor(page.foregroundColor || "");
      setBackgroundColor(page.backgroundColor || "");
    }
  }, [page]);

  const handleSave = () => {
    onSave({
      useCustomTheme,
      foregroundColor: useCustomTheme ? foregroundColor : undefined,
      backgroundColor: useCustomTheme ? backgroundColor : undefined,
    });
    onOpenChange(false);
  };

  if (!page) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Page Settings: {page.name}</DialogTitle>
          <DialogDescription>
            Customize the appearance of this page. By default, pages use your
            venue's theme settings.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="useCustomTheme"
              checked={useCustomTheme}
              onChange={(e) => setUseCustomTheme(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-600"
            />
            <label htmlFor="useCustomTheme" className="text-sm font-medium">
              Use custom theme for this page
            </label>
          </div>

          {useCustomTheme && (
            <div className="space-y-4 pl-7 border-l-2 border-zinc-200 dark:border-zinc-700">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Foreground Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={foregroundColor || "#000000"}
                    onChange={(e) => setForegroundColor(e.target.value)}
                    className="h-10 w-20 rounded border border-zinc-200 dark:border-zinc-700"
                  />
                  <input
                    type="text"
                    value={foregroundColor}
                    onChange={(e) => setForegroundColor(e.target.value)}
                    placeholder="#000000"
                    className="flex-1 px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800"
                  />
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Text and UI element color for this page
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Background Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={backgroundColor || "#ffffff"}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="h-10 w-20 rounded border border-zinc-200 dark:border-zinc-700"
                  />
                  <input
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    placeholder="#ffffff"
                    className="flex-1 px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800"
                  />
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Background color for this page
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <button
              onClick={() => onOpenChange(false)}
              className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100"
            >
              Save Settings
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
