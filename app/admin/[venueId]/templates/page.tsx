"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseStore } from "../../../lib/supabase-store";
import { CafeSettings, TemplateType } from "../../../lib/types";
import { Check } from "lucide-react";

const templates: Array<{
  id: TemplateType;
  name: string;
  description: string;
  preview: string;
  colors: { bg: string; card: string; accent: string };
}> = [
  {
    id: "basic",
    name: "Basic",
    description: "Clean and simple design for any venue",
    preview: "bg-white",
    colors: { bg: "bg-white", card: "bg-zinc-100", accent: "bg-zinc-900" },
  },
  {
    id: "modern",
    name: "Modern",
    description: "Dark, sleek aesthetic for contemporary spaces",
    preview: "bg-zinc-950",
    colors: { bg: "bg-zinc-950", card: "bg-zinc-900", accent: "bg-white" },
  },
  {
    id: "warm",
    name: "Warm",
    description: "Cozy amber tones for welcoming atmospheres",
    preview: "bg-amber-50",
    colors: { bg: "bg-amber-50", card: "bg-white", accent: "bg-amber-800" },
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Sophisticated slate palette for fine dining",
    preview: "bg-slate-50",
    colors: { bg: "bg-slate-50", card: "bg-white", accent: "bg-slate-800" },
  },
  {
    id: "vibrant",
    name: "Vibrant",
    description: "Bold purple-pink gradient for energetic brands",
    preview: "bg-gradient-to-br from-purple-50 to-pink-50",
    colors: {
      bg: "bg-gradient-to-br from-purple-100 to-pink-100",
      card: "bg-white",
      accent: "bg-purple-600",
    },
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Ultra-clean, typography-focused design",
    preview: "bg-neutral-50",
    colors: {
      bg: "bg-neutral-50",
      card: "bg-transparent",
      accent: "bg-neutral-900",
    },
  },
  {
    id: "rustic",
    name: "Rustic",
    description: "Warm stone tones with handcrafted feel",
    preview: "bg-stone-100",
    colors: {
      bg: "bg-stone-100",
      card: "bg-amber-50/50",
      accent: "bg-amber-800",
    },
  },
  {
    id: "custom",
    name: "Custom",
    description: "Fully customizable with your brand colors and fonts",
    preview: "bg-gradient-to-br from-zinc-100 to-zinc-200",
    colors: {
      bg: "bg-gradient-to-br from-zinc-100 to-zinc-200",
      card: "bg-white",
      accent: "bg-zinc-900",
    },
  },
];

export default function TemplatesPage({
  params,
}: {
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = use(params);
  const router = useRouter();
  const [settings, setSettings] = useState<CafeSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const data = await supabaseStore.getSettings(venueId);
      setSettings(data);
      setLoading(false);
    };
    fetchSettings();
  }, [venueId]);

  const selectTemplate = async (templateId: TemplateType) => {
    if (!settings) return;
    const updated = { ...settings, template: templateId };
    setSettings(updated);
    await supabaseStore.saveSettings(venueId, updated);
  };

  if (loading || !settings) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-zinc-500">Loading templates...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-zinc-900 dark:text-zinc-100">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">Choose a Template</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Select a pre-made template for your digital menu. You can customize
          colors and fonts after selection.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => {
          const isSelected = settings.template === template.id;
          return (
            <button
              key={template.id}
              onClick={() => selectTemplate(template.id)}
              className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all ${
                isSelected
                  ? "border-zinc-900 shadow-lg dark:border-white"
                  : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600"
              }`}
            >
              {isSelected && (
                <div className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                  <Check size={16} />
                </div>
              )}

              <div
                className={`h-32 ${template.preview} flex items-center justify-center p-4`}
              >
                <div className="flex w-full flex-col gap-2">
                  <div
                    className={`h-3 w-3/4 rounded ${template.colors.card}`}
                  />
                  <div
                    className={`h-2 w-1/2 rounded ${template.colors.card}`}
                  />
                  <div
                    className={`mt-2 h-2 w-1/4 rounded ${template.colors.accent}`}
                  />
                </div>
              </div>

              <div className="bg-white p-4 dark:bg-zinc-800">
                <h3 className="font-semibold">{template.name}</h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {template.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {settings.template === "custom" && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <h2 className="mb-4 font-semibold">Customize Your Brand</h2>
          <p className="mb-4 text-sm text-zinc-500">
            Personalize your menu with your brand colors and preferred font.
          </p>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Foreground Color
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="color"
                  value={settings.primaryColor || "#000000"}
                  onChange={(e) => {
                    const updated = { ...settings, primaryColor: e.target.value };
                    setSettings(updated);
                    supabaseStore.saveSettings(venueId, updated);
                  }}
                  className="h-10 w-16 cursor-pointer rounded border border-zinc-200 dark:border-zinc-600"
                />
                <input
                  type="text"
                  value={settings.primaryColor || "#000000"}
                  onChange={(e) => {
                    const updated = { ...settings, primaryColor: e.target.value };
                    setSettings(updated);
                  }}
                  onBlur={() => {
                    supabaseStore.saveSettings(venueId, settings);
                  }}
                  className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  placeholder="#000000"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium uppercase text-zinc-400">
                Background Color
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="color"
                  value={settings.accentColor || "#ffffff"}
                  onChange={(e) => {
                    const updated = { ...settings, accentColor: e.target.value };
                    setSettings(updated);
                    supabaseStore.saveSettings(venueId, updated);
                  }}
                  className="h-10 w-16 cursor-pointer rounded border border-zinc-200 dark:border-zinc-600"
                />
                <input
                  type="text"
                  value={settings.accentColor || "#ffffff"}
                  onChange={(e) => {
                    const updated = { ...settings, accentColor: e.target.value };
                    setSettings(updated);
                  }}
                  onBlur={() => {
                    supabaseStore.saveSettings(venueId, settings);
                  }}
                  className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  placeholder="#ffffff"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium uppercase text-zinc-400">
                Google Font
              </label>
              <select
                value={settings.fontFamily || "Inter"}
                onChange={(e) => {
                  const updated = { ...settings, fontFamily: e.target.value as any };
                  setSettings(updated);
                  supabaseStore.saveSettings(venueId, updated);
                }}
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              >
                <option value="Inter">Inter</option>
                <option value="Playfair Display">Playfair Display</option>
                <option value="Roboto">Roboto</option>
                <option value="Lora">Lora</option>
                <option value="Montserrat">Montserrat</option>
                <option value="Open Sans">Open Sans</option>
                <option value="Raleway">Raleway</option>
                <option value="Poppins">Poppins</option>
                <option value="Merriweather">Merriweather</option>
                <option value="Oswald">Oswald</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h2 className="font-semibold">Current Selection</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Template:{" "}
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {settings.template}
          </span>
        </p>
        <button
          onClick={() => router.push(`/admin/${venueId}/dashboard`)}
          className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
        >
          Continue to Dashboard
        </button>
      </div>
    </div>
  );
}
