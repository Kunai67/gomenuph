"use client";

import { useState } from "react";

const templates = [
  {
    id: "basic",
    name: "Basic",
    colors: { bg: "#ffffff", text: "#18181b", accent: "#18181b" },
  },
  {
    id: "modern",
    name: "Modern",
    colors: { bg: "#09090b", text: "#ffffff", accent: "#ffffff" },
  },
  {
    id: "warm",
    name: "Warm",
    colors: { bg: "#fffbeb", text: "#92400e", accent: "#92400e" },
  },
  {
    id: "elegant",
    name: "Elegant",
    colors: { bg: "#f8fafc", text: "#1e293b", accent: "#1e293b" },
  },
  {
    id: "vibrant",
    name: "Vibrant",
    colors: { bg: "#faf5ff", text: "#7c3aed", accent: "#7c3aed" },
  },
  {
    id: "minimalist",
    name: "Minimalist",
    colors: { bg: "#fafafa", text: "#171717", accent: "#171717" },
  },
  {
    id: "rustic",
    name: "Rustic",
    colors: { bg: "#f5f5f4", text: "#92400e", accent: "#92400e" },
  },
];

const sampleMenu = {
  categories: [
    {
      name: "Coffee",
      items: [
        { name: "Espresso", price: "₱120" },
        { name: "Cappuccino", price: "₱150" },
      ],
    },
    {
      name: "Pastries",
      items: [
        { name: "Croissant", price: "₱95" },
        { name: "Muffin", price: "₱85" },
      ],
    },
  ],
};

export default function TemplateSnippet() {
  const [selectedTemplate, setSelectedTemplate] = useState(
    templates[templates.length - 1],
  );

  return (
    <div className="flex flex-col gap-4">
      <div
        className="relative rounded-lg shadow-md overflow-hidden transition-all duration-500"
        style={{
          backgroundColor: selectedTemplate.colors.bg,
          minHeight: "320px",
        }}
      >
        <div className="p-6">
          <div
            className="text-center mb-6 pb-4 border-b-2 transition-colors duration-500"
            style={{ borderColor: selectedTemplate.colors.accent }}
          >
            <h2
              className="text-2xl font-bold transition-colors duration-500"
              style={{ color: selectedTemplate.colors.text }}
            >
              Menu
            </h2>
            <p
              className="text-sm mt-1 transition-colors duration-500"
              style={{ color: selectedTemplate.colors.text, opacity: 0.7 }}
            >
              Sample Cafe
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {sampleMenu.categories.map((category) => (
              <div key={category.name}>
                <h3
                  className="text-sm font-bold mb-2 transition-colors duration-500"
                  style={{ color: selectedTemplate.colors.accent }}
                >
                  {category.name}
                </h3>
                <div className="space-y-1.5">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between text-xs"
                    >
                      <span
                        className="transition-colors duration-500"
                        style={{ color: selectedTemplate.colors.text }}
                      >
                        {item.name}
                      </span>
                      <span
                        className="font-medium transition-colors duration-500"
                        style={{ color: selectedTemplate.colors.accent }}
                      >
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setSelectedTemplate(template)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
              selectedTemplate.id === template.id
                ? "ring-(--brand-green) ring-2 ring-offset-2 scale-105"
                : "hover:scale-105"
            }`}
            style={{
              backgroundColor: template.colors.accent,
              color: template.colors.bg,
              borderColor: template.colors.accent,
            }}
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
}
