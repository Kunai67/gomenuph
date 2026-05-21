"use client";

import React, { lazy, Suspense } from "react";
import { MenuItem, Category, CafeSettings } from "../../app/lib/types";
import { MenuTemplateProps } from "./index";
import { usePageNavigation } from "./usePageNavigation";
import PageNavigation from "./PageNavigation";

const Template2Modal = lazy(() => import("./Template2Modal"));

interface MenuSectionProps {
  title: string;
  items: Array<{
    name: string;
    price: string;
    description?: string;
    originalItem: MenuItem;
    imageUrl?: string;
  }>;
  onItemClick: (item: MenuItem) => void;
}

const MenuSection = ({ title, items, onItemClick }: MenuSectionProps) => (
  <div className="mb-10">
    <h3 className="text-2xl font-semibold mb-6 pb-2 border-b border-gray-300 text-gray-700">
      {title}
    </h3>
    <ul className="space-y-5">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-4 cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded transition"
          onClick={() => onItemClick(item.originalItem)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onItemClick(item.originalItem);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`View details for ${item.name}`}
        >
          <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-orange-300 to-orange-400" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <span className="text-base font-semibold text-gray-800 block">
                  {item.name}
                </span>
                {item.description && (
                  <span className="text-sm text-gray-500 block mt-1 leading-snug italic">
                    {item.description}
                  </span>
                )}
              </div>
              <span className="font-semibold text-gray-800 text-base whitespace-nowrap">
                {item.price}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default function Template6({
  items,
  categories,
  settings,
  pages,
  activePage,
  onPageChange,
  onItemClick = () => {},
  selectedItem,
  onCloseModal = () => {},
}: MenuTemplateProps) {
  const {
    currentPageIndex,
    pageCategories,
    pageItems,
    goToPreviousPage,
    goToNextPage,
  } = usePageNavigation(pages, categories, items, activePage, onPageChange);

  const displayCategories =
    pages && pages.length > 0 ? pageCategories : categories;
  const displayItems = pages && pages.length > 0 ? pageItems : items;

  const groupedByCategory = displayCategories.reduce(
    (acc, category) => {
      const categoryItems = displayItems
        .filter((item) => item.categoryId === category.id)
        .map((item) => ({
          name: item.name,
          price: `${settings.currency}${item.price.toFixed(0)}`,
          description: item.description || undefined,
          originalItem: item,
          imageUrl: item.image,
        }));

      if (categoryItems.length > 0) {
        acc[category.name] = categoryItems;
      }
      return acc;
    },
    {} as Record<
      string,
      Array<{
        name: string;
        price: string;
        description?: string;
        originalItem: MenuItem;
        imageUrl?: string;
      }>
    >,
  );

  const categoryNames = Object.keys(groupedByCategory);

  const placeholderColors = [
    "bg-gradient-to-br from-amber-700 to-amber-900",
    "bg-gradient-to-br from-orange-400 to-orange-600",
    "bg-gradient-to-br from-yellow-600 to-yellow-800",
    "bg-gradient-to-br from-amber-500 to-amber-700",
  ];

  return (
    <>
      {pages && pages.length > 1 && (
        <PageNavigation
          pages={pages}
          currentPageIndex={currentPageIndex}
          onPrevious={goToPreviousPage}
          onNext={goToNextPage}
          accentColor={settings.accentColor || "#8B4513"}
          theme="light"
        />
      )}
      <div
        className="min-h-screen bg-white flex items-start justify-center p-0"
        style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
      >
        <div className="w-full max-w-7xl mx-auto flex min-h-screen">
          {/* Left Side - Image Placeholders */}
          <div className="w-[32%] bg-gray-100 flex flex-col">
            {/* Logo/Branding Section */}
            <div className="bg-gradient-to-br from-amber-800 to-amber-900 p-8 flex flex-col items-center justify-center h-[270px]">
              <div className="w-32 h-32 rounded-full border-4 border-amber-600 flex items-center justify-center mb-4 bg-amber-700">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 text-amber-200 mx-auto"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M2 21h19v-3H2v3zM20 8H4V6h16v2zm-2-6H6v2h12V2zm-5.96 8.5c.38.76 1.02 1.39 1.79 1.79L12 13.5l-1.83-1.21c.77-.4 1.41-1.03 1.79-1.79h.08z" />
                    <path d="M12 17.5c-1.84 0-3.48-.81-4.62-2.09C6.87 16.5 6 17.67 6 19h12c0-1.33-.87-2.5-2.38-3.59-1.14 1.28-2.78 2.09-4.62 2.09z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-amber-100 text-2xl font-bold text-center tracking-wide">
                {settings.name || "KEFFI-CAFE"}
              </h2>
              <p className="text-amber-200 text-sm font-medium mt-2 uppercase tracking-widest">
                FOOD MENU
              </p>
            </div>

            {/* Image Placeholders */}
            <div className={`flex-1 ${placeholderColors[0]} h-[250px]`} />
            <div className={`flex-1 ${placeholderColors[1]} h-[250px]`} />
            <div className={`flex-1 ${placeholderColors[2]} h-[250px]`} />
            <div className={`flex-1 ${placeholderColors[3]} h-[250px]`} />
          </div>

          {/* Right Side - Menu Content */}
          <div className="flex-1 bg-white p-12 overflow-y-auto">
            {/* Menu Sections */}
            <div className="max-w-2xl">
              {categoryNames.map((categoryName) => (
                <MenuSection
                  key={categoryName}
                  title={categoryName}
                  items={groupedByCategory[categoryName]}
                  onItemClick={onItemClick}
                />
              ))}
            </div>
          </div>
        </div>

        {selectedItem && settings && (
          <Suspense fallback={null}>
            <Template2Modal
              item={selectedItem}
              currency={settings.currency}
              onClose={onCloseModal}
            />
          </Suspense>
        )}
      </div>
    </>
  );
}
