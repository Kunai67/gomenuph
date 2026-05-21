"use client";

import { useEffect, useState } from "react";
import { DemoStorage } from "../../lib/demo-storage";
import { Check } from "lucide-react";

type TemplateType =
  | "Template1"
  | "Template2"
  | "Template3"
  | "Template4"
  | "Template5"
  | "Template6"
  | "Template7";

const templates: Array<{
  id: TemplateType;
  name: string;
  description: string;
  preview: string;
  colors: { bg: string; card: string; accent: string };
}> = [
  {
    id: "Template1",
    name: "Classic",
    description: "Clean and simple design for any venue",
    preview: "bg-white",
    colors: { bg: "bg-white", card: "bg-zinc-100", accent: "bg-zinc-900" },
  },
  {
    id: "Template2",
    name: "Modern",
    description: "Dark, sleek aesthetic for contemporary spaces",
    preview: "bg-zinc-950",
    colors: { bg: "bg-zinc-950", card: "bg-zinc-900", accent: "bg-white" },
  },
  {
    id: "Template3",
    name: "Warm",
    description: "Cozy amber tones for welcoming atmospheres",
    preview: "bg-amber-50",
    colors: { bg: "bg-amber-50", card: "bg-white", accent: "bg-amber-800" },
  },
  {
    id: "Template4",
    name: "Elegant",
    description: "Sophisticated slate palette for fine dining",
    preview: "bg-slate-50",
    colors: { bg: "bg-slate-50", card: "bg-white", accent: "bg-slate-800" },
  },
  {
    id: "Template5",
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
    id: "Template6",
    name: "Cafe Menu",
    description: "Split-panel design with image showcase and menu items",
    preview: "bg-white",
    colors: {
      bg: "bg-white",
      card: "bg-gray-50",
      accent: "bg-amber-800",
    },
  },
  {
    id: "Template7",
    name: "Rustic",
    description: "Warm stone tones with handcrafted feel",
    preview: "bg-stone-100",
    colors: {
      bg: "bg-stone-100",
      card: "bg-amber-50/50",
      accent: "bg-amber-800",
    },
  },
];

export default function DemoTemplatesPage() {
  const [currentTemplate, setCurrentTemplate] =
    useState<TemplateType>("Template1");

  useEffect(() => {
    const venue = DemoStorage.getVenue();
    setCurrentTemplate(venue.template as TemplateType);
  }, []);

  const selectTemplate = (templateId: TemplateType) => {
    setCurrentTemplate(templateId);
    DemoStorage.updateVenue({ template: templateId });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <h1 className="text-xl font-bold">Choose a Template</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Select a pre-made template for your digital menu. You can customize
          colors and fonts after selection.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => {
          const isSelected = currentTemplate === template.id;
          return (
            <button
              key={template.id}
              onClick={() => selectTemplate(template.id)}
              className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all ${
                isSelected
                  ? "border-zinc-900 shadow-lg ring-2 ring-zinc-900 ring-offset-2"
                  : "border-zinc-200 hover:border-zinc-300 hover:shadow-md"
              }`}
            >
              {isSelected && (
                <div className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white">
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
                  <div className="mt-2 flex gap-2">
                    <div
                      className={`h-12 w-12 rounded ${template.colors.card}`}
                    />
                    <div className="flex-1">
                      <div
                        className={`h-2 w-full rounded ${template.colors.card}`}
                      />
                      <div
                        className={`mt-1 h-2 w-2/3 rounded ${template.colors.card}`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4">
                <h3 className="font-semibold text-zinc-900">{template.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  {template.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
