"use client";

import { use, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";

export default function PreviewMenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-900">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Menu Preview
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("desktop")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                viewMode === "desktop"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
              }`}
            >
              <Monitor size={16} />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              onClick={() => setViewMode("mobile")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
                viewMode === "mobile"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
              }`}
            >
              <Smartphone size={16} />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-16">
        <div
          className={`w-full ${viewMode === "desktop" ? "block" : "hidden"}`}
        >
          <iframe
            src={`/menu/${slug}?preview=true`}
            className="w-full min-h-screen border-0"
            title="Desktop Preview"
          />
        </div>
        <div
          className={`flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 sm:p-8 ${viewMode === "mobile" ? "block" : "hidden"}`}
        >
          <div className="relative w-full max-w-[375px] h-[667px] bg-white dark:bg-zinc-950 rounded-[2.5rem] shadow-2xl border-[14px] border-zinc-900 dark:border-zinc-800 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-zinc-900 dark:bg-zinc-800 rounded-b-3xl z-10"></div>
            <iframe
              src={`/menu/${slug}?preview=true`}
              className="w-full h-full border-0"
              title="Mobile Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
