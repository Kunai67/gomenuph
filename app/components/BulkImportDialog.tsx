"use client";

import { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  Upload,
  Download,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MenuItem, Category } from "../lib/types";

interface BulkImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: Category[];
  activePageId: string | null;
  onImport: (items: MenuItem[], newCategories: Category[]) => Promise<void>;
}

interface ParsedItem {
  category: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
}

export default function BulkImportDialog({
  open,
  onOpenChange,
  categories,
  activePageId,
  onImport,
}: BulkImportDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [importStats, setImportStats] = useState<{
    itemsImported: number;
    categoriesCreated: number;
  } | null>(null);

  const downloadTemplate = useCallback(() => {
    const link = document.createElement("a");
    link.setAttribute(
      "href",
      "https://wzrkrcomkyhsamfmuduq.supabase.co/storage/v1/object/public/public-bucket/GoMenu%20PH%20Bulk%20Import%20Template%20(1).xlsx",
    );
    link.setAttribute("download", "GoMenu_Bulk_Import_Template.xlsx");
    link.setAttribute("target", "_blank");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const parseCSV = useCallback((content: string): ParsedItem[] => {
    const lines = content.split("\n").filter((line) => line.trim());
    const items: ParsedItem[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const regex = /(?:^|,)(?:"([^"]*)"|([^,]*))/g;
      const matches: string[] = [];
      let match;

      while ((match = regex.exec(line)) !== null) {
        matches.push(match[1] !== undefined ? match[1] : match[2]);
      }

      if (matches.length >= 4) {
        const price = parseFloat(matches[3]);
        if (isNaN(price)) {
          throw new Error(`Invalid price on line ${i + 1}: "${matches[3]}"`);
        }

        items.push({
          category: matches[0].trim(),
          name: matches[1].trim(),
          description: matches[2].trim(),
          price,
          imageUrl: matches[4]?.trim() || undefined,
        });
      }
    }

    return items;
  }, []);

  const parseXLSX = useCallback(
    async (file: File): Promise<ParsedItem[]> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = new Uint8Array(e.target?.result as ArrayBuffer);
            const workbook = (window as any).XLSX.read(data, { type: "array" });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const csvContent = (window as any).XLSX.utils.sheet_to_csv(
              firstSheet,
            );
            const items = parseCSV(csvContent);
            resolve(items);
          } catch (err) {
            reject(err);
          }
        };
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsArrayBuffer(file);
      });
    },
    [parseCSV],
  );

  const loadXLSXLibrary = useCallback(async () => {
    if ((window as any).XLSX) return;

    return new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src =
        "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load XLSX library"));
      document.head.appendChild(script);
    });
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0];
      if (selectedFile) {
        const extension = selectedFile.name.split(".").pop()?.toLowerCase();
        if (extension === "csv" || extension === "xlsx") {
          setFile(selectedFile);
          setError(null);
          setSuccess(false);
          setImportStats(null);
        } else {
          setError("Please select a CSV or XLSX file");
          setFile(null);
        }
      }
    },
    [],
  );

  const handleImport = useCallback(async () => {
    if (!file) return;

    setImporting(true);
    setError(null);
    setSuccess(false);
    setImportStats(null);

    try {
      let parsedItems: ParsedItem[];
      const extension = file.name.split(".").pop()?.toLowerCase();

      if (extension === "csv") {
        const text = await file.text();
        parsedItems = parseCSV(text);
      } else if (extension === "xlsx") {
        await loadXLSXLibrary();
        parsedItems = await parseXLSX(file);
      } else {
        throw new Error("Unsupported file format");
      }

      if (parsedItems.length === 0) {
        throw new Error("No valid items found in file");
      }

      const uniqueCategories = [
        ...new Set(parsedItems.map((item) => item.category)),
      ];
      const categoryMap = new Map<string, string>();
      const newCategories: Category[] = [];

      for (const categoryName of uniqueCategories) {
        const existing = categories.find(
          (c) =>
            c.name.toLowerCase() === categoryName.toLowerCase() &&
            c.pageId === activePageId,
        );

        if (existing) {
          categoryMap.set(categoryName, existing.id);
        } else {
          const newId = uuidv4();
          categoryMap.set(categoryName, newId);
          newCategories.push({
            id: newId,
            name: categoryName,
            pageId: activePageId || undefined,
          });
        }
      }

      const menuItems: MenuItem[] = parsedItems.map((item) => ({
        id: uuidv4(),
        name: item.name,
        description: item.description,
        price: item.price,
        categoryId: categoryMap.get(item.category) || "",
        image: item.imageUrl,
        soldOut: false,
        popular: false,
      }));

      await onImport(menuItems, newCategories);

      setSuccess(true);
      setImportStats({
        itemsImported: menuItems.length,
        categoriesCreated: newCategories.length,
      });
      setFile(null);

      setTimeout(() => {
        onOpenChange(false);
        setSuccess(false);
        setImportStats(null);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to import items");
    } finally {
      setImporting(false);
    }
  }, [
    file,
    parseCSV,
    parseXLSX,
    loadXLSXLibrary,
    categories,
    activePageId,
    onImport,
    onOpenChange,
  ]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-screen overflow-scroll min-w-full md:min-w-3xl">
        <DialogHeader>
          <DialogTitle>Bulk Import Menu Items</DialogTitle>
          <DialogDescription>
            Upload a CSV or XLSX file to import multiple menu items at once.
            Categories will be created automatically if they don't exist.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
              <div className="flex items-start gap-3">
                <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100">
                    Download Template
                  </h4>
                  <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">
                    Use our template to ensure your file is formatted correctly.
                  </p>
                  <button
                    onClick={downloadTemplate}
                    className="mt-3 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    <Download size={16} />
                    Download Template (XLSX)
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">Upload File</label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={handleFileChange}
                  className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm file:mr-4 file:rounded file:border-0 file:bg-zinc-100 file:px-3 file:py-1 file:text-sm file:font-medium hover:file:bg-zinc-200 dark:border-zinc-600 dark:bg-zinc-800 dark:file:bg-zinc-700 dark:hover:file:bg-zinc-600"
                />
              </div>
              {file && (
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <FileSpreadsheet size={16} />
                  <span>{file.name}</span>
                  <button
                    onClick={() => setFile(null)}
                    className="ml-auto text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                <div className="flex-1">
                  <h4 className="font-medium text-red-900 dark:text-red-100">
                    Import Error
                  </h4>
                  <p className="mt-1 text-sm text-red-700 dark:text-red-300">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {success && importStats && (
              <div className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-400" />
                <div className="flex-1">
                  <h4 className="font-medium text-green-900 dark:text-green-100">
                    Import Successful!
                  </h4>
                  <p className="mt-1 text-sm text-green-700 dark:text-green-300">
                    Imported {importStats.itemsImported} items
                    {importStats.categoriesCreated > 0 &&
                      ` and created ${importStats.categoriesCreated} new categories`}
                    .
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
              <h4 className="mb-2 font-medium">File Format Requirements</h4>
              <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <li>• First row must be headers</li>
                <li>
                  • Required columns: Category, Item Name, Description, Price
                </li>
                <li>• Optional column: Image URL (full URL to image)</li>
                <li>
                  • Categories will be created automatically if they don't exist
                </li>
                <li>• Price must be a valid number (e.g., 3.50)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t pt-4 dark:border-zinc-700">
          <button
            onClick={() => onOpenChange(false)}
            className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
            disabled={importing}
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={!file || importing}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            {importing ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent dark:border-zinc-900 dark:border-t-transparent" />
                Importing...
              </>
            ) : (
              <>
                <Upload size={16} />
                Import Items
              </>
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
