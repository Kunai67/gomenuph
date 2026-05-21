"use client";

import { useState, useEffect } from "react";
import { MenuPage, TemplateAsset, PageAsset, MenuItem, Category, CafeSettings } from "../lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AssetGallery from "./AssetGallery";
import { X, Eye, Maximize2 } from "lucide-react";
import { menuTemplates } from "@/components/menu-templates";

interface PageSettingsDialogProps {
  page: MenuPage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updates: Partial<MenuPage>) => void;
}

const AVAILABLE_TEMPLATES = [
  { 
    id: "", 
    name: "None (Use Menu Template)",
    description: "Use the menu-wide template setting",
    preview: null,
  },
  { 
    id: "template6", 
    name: "Side Branded Layout",
    description: "Modern layout with customizable side branding images",
    preview: "/menu-templates/Template6/preview.png",
    slots: 3,
  },
];

export default function PageSettingsDialog({
  page,
  open,
  onOpenChange,
  onSave,
}: PageSettingsDialogProps) {
  const [useCustomTheme, setUseCustomTheme] = useState(false);
  const [foregroundColor, setForegroundColor] = useState("");
  const [backgroundColor, setBackgroundColor] = useState("");
  const [pageTemplate, setPageTemplate] = useState("");
  const [templateAssets, setTemplateAssets] = useState<TemplateAsset[]>([]);
  const [showAssetGallery, setShowAssetGallery] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);

  useEffect(() => {
    if (page) {
      setUseCustomTheme(page.useCustomTheme || false);
      setForegroundColor(page.foregroundColor || "");
      setBackgroundColor(page.backgroundColor || "");
      setPageTemplate(page.pageTemplate || "");
      setTemplateAssets(page.templateAssets || []);
    }
  }, [page]);

  const selectedTemplate = AVAILABLE_TEMPLATES.find(
    (t) => t.id === pageTemplate
  );

  const handleTemplateChange = (templateId: string) => {
    setPageTemplate(templateId);
    const template = AVAILABLE_TEMPLATES.find((t) => t.id === templateId);
    if (template && template.slots) {
      const newAssets: TemplateAsset[] = [];
      for (let i = 0; i < template.slots; i++) {
        newAssets.push({ slot: `image${i + 1}` });
      }
      setTemplateAssets(newAssets);
    } else {
      setTemplateAssets([]);
    }
  };

  const handleAssetSelect = (asset: PageAsset) => {
    if (selectedSlot) {
      setTemplateAssets((prev) =>
        prev.map((a) =>
          a.slot === selectedSlot
            ? { ...a, url: asset.url, assetId: asset.id }
            : a
        )
      );
      setShowAssetGallery(false);
      setSelectedSlot(null);
    }
  };

  const handleRemoveAsset = (slot: string) => {
    setTemplateAssets((prev) =>
      prev.map((a) => (a.slot === slot ? { slot: a.slot } : a))
    );
  };

  const handleSave = () => {
    onSave({
      useCustomTheme,
      foregroundColor: useCustomTheme ? foregroundColor : undefined,
      backgroundColor: useCustomTheme ? backgroundColor : undefined,
      pageTemplate: pageTemplate !== null && pageTemplate !== undefined ? pageTemplate : undefined,
      templateAssets: pageTemplate ? templateAssets : undefined,
    });
    onOpenChange(false);
  };

  const getMockData = () => {
    const mockCategories: Category[] = [
      { id: "cat1", name: "Coffee", displayOrder: 1 },
      { id: "cat2", name: "Pastries", displayOrder: 2 },
    ];

    const mockItems: MenuItem[] = [
      { id: "1", name: "Espresso", price: 3.5, categoryId: "cat1", displayOrder: 1, description: "", soldOut: false },
      { id: "2", name: "Cappuccino", price: 4.5, categoryId: "cat1", displayOrder: 2, description: "", soldOut: false },
      { id: "3", name: "Latte", price: 4.5, categoryId: "cat1", displayOrder: 3, description: "", soldOut: false },
      { id: "4", name: "Croissant", price: 3.0, categoryId: "cat2", displayOrder: 1, description: "", soldOut: false },
      { id: "5", name: "Muffin", price: 3.5, categoryId: "cat2", displayOrder: 2, description: "", soldOut: false },
    ];

    const mockSettings: CafeSettings = {
      name: "Sample Cafe",
      tagline: "Quality Coffee & Pastries",
      currency: "$",
      template: "default" as CafeSettings["template"],
    };

    return { mockCategories, mockItems, mockSettings };
  };

  if (!page) return null;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Page Settings: {page.name}</DialogTitle>
            <DialogDescription>
              Customize the appearance and template for this page.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Page Template
                </label>
                <div className="flex gap-2">
                  <select
                    value={pageTemplate}
                    onChange={(e) => handleTemplateChange(e.target.value)}
                    className="flex-1 px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800"
                  >
                    {AVAILABLE_TEMPLATES.map((template) => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => setShowTemplateSelector(true)}
                    className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 flex items-center gap-2"
                  >
                    <Eye size={16} />
                    <span className="text-sm">Browse</span>
                  </button>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Select a template layout for this page. Templates override the
                  menu-wide template setting.
                </p>
              </div>

              {selectedTemplate && selectedTemplate.slots && (
                <div className="space-y-3 pl-4 border-l-2 border-zinc-200 dark:border-zinc-700">
                  <h4 className="text-sm font-medium">Template Images</h4>
                  <p className="text-xs text-zinc-500">
                    Upload and select images for the template placeholders
                    (optional)
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {templateAssets.map((asset, index) => (
                      <div
                        key={asset.slot}
                        className="relative aspect-square rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-600 overflow-hidden"
                      >
                        {asset.url ? (
                          <>
                            <img
                              src={asset.url}
                              alt={`Slot ${index + 1}`}
                              className="h-full w-full object-cover"
                            />
                            <button
                              onClick={() => handleRemoveAsset(asset.slot)}
                              className="absolute top-1 right-1 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                            >
                              <X size={12} />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedSlot(asset.slot);
                              setShowAssetGallery(true);
                            }}
                            className="h-full w-full flex flex-col items-center justify-center gap-1 text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                          >
                            <span className="text-2xl">+</span>
                            <span className="text-xs">Image {index + 1}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-700 pt-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="useCustomTheme"
                  checked={useCustomTheme}
                  onChange={(e) => setUseCustomTheme(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-600"
                />
                <label htmlFor="useCustomTheme" className="text-sm font-medium">
                  Use custom theme colors for this page
                </label>
              </div>

              {useCustomTheme && (
                <div className="space-y-4 pl-7 mt-4 border-l-2 border-zinc-200 dark:border-zinc-700">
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
            </div>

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

      <Dialog open={showAssetGallery} onOpenChange={setShowAssetGallery}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Select Image</DialogTitle>
            <DialogDescription>
              Choose an image from your asset gallery or upload a new one
            </DialogDescription>
          </DialogHeader>
          <AssetGallery
            venueId={page.venueId}
            onSelectAsset={handleAssetSelect}
            selectedAssetId={
              templateAssets.find((a) => a.slot === selectedSlot)?.assetId
            }
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showTemplateSelector} onOpenChange={setShowTemplateSelector}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Choose Template</DialogTitle>
            <DialogDescription>
              Select a template layout for this page. Click on a template card to select it.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {AVAILABLE_TEMPLATES.map((template) => {
              const TemplateComponent = template.id ? menuTemplates[template.id] : null;
              const { mockCategories, mockItems, mockSettings } = getMockData();

              return (
                <div
                  key={template.id}
                  className={`relative group border-2 rounded-lg overflow-hidden transition-all ${
                    pageTemplate === template.id
                      ? "border-zinc-900 dark:border-white"
                      : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500"
                  }`}
                >
                  <button
                    onClick={() => {
                      handleTemplateChange(template.id);
                      setShowTemplateSelector(false);
                    }}
                    className="w-full text-left"
                  >
                    <div className="aspect-[4/3] bg-zinc-100 dark:bg-zinc-800 relative overflow-hidden">
                      {TemplateComponent ? (
                        <div className="w-full h-full overflow-hidden scale-[0.25] origin-top-left" style={{ width: '400%', height: '400%' }}>
                          <TemplateComponent
                            items={mockItems}
                            categories={mockCategories}
                            settings={mockSettings}
                          />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                          <div className="text-center">
                            <Eye size={32} className="mx-auto mb-2" />
                            <p className="text-sm">Default Template</p>
                          </div>
                        </div>
                      )}
                      {pageTemplate === template.id && (
                        <div className="absolute top-2 right-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-2 py-1 rounded text-xs font-medium">
                          Selected
                        </div>
                      )}
                    </div>
                  </button>
                  <div className="p-4">
                    <h3 className="font-semibold text-base mb-1">{template.name}</h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-3">
                      {template.description}
                    </p>
                    {template.slots && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-3">
                        Requires {template.slots} custom images
                      </p>
                    )}
                    {TemplateComponent && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewTemplateId(template.id);
                        }}
                        className="w-full px-3 py-2 text-sm border border-zinc-300 dark:border-zinc-600 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center justify-center gap-2"
                      >
                        <Maximize2 size={14} />
                        Preview
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!previewTemplateId} onOpenChange={() => setPreviewTemplateId(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] overflow-auto p-0">
          <div className="sticky top-0 z-10 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-4">
            <DialogHeader>
              <DialogTitle>
                {AVAILABLE_TEMPLATES.find(t => t.id === previewTemplateId)?.name} Preview
              </DialogTitle>
              <DialogDescription>
                Full-size preview with sample data
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-4">
            {previewTemplateId && menuTemplates[previewTemplateId] && (() => {
              const TemplateComponent = menuTemplates[previewTemplateId];
              const { mockCategories, mockItems, mockSettings } = getMockData();
              return (
                <TemplateComponent
                  items={mockItems}
                  categories={mockCategories}
                  settings={mockSettings}
                />
              );
            })()}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
