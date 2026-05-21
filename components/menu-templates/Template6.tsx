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
  accentColor?: string;
  primaryColor?: string;
}

const MenuSection = ({
  title,
  items,
  onItemClick,
  accentColor,
  primaryColor,
}: MenuSectionProps) => {
  const hexToRgba = (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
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
                <div
                  className="w-full h-full"
                  style={{
                    background: accentColor
                      ? `linear-gradient(to bottom right, ${hexToRgba(accentColor, 0.4)}, ${hexToRgba(accentColor, 0.6)})`
                      : "linear-gradient(to bottom right, rgb(253 186 116), rgb(251 146 60))",
                  }}
                />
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
};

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
  pageTemplateAssets,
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

  const currentPage = pages?.find((p) => p.id === activePage);
  const usePageColors = currentPage?.useCustomTheme;

  const getAssetUrl = (slot: string): string | undefined => {
    return pageTemplateAssets?.find((asset) => asset.slot === slot)?.url;
  };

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

  const accentColor =
    usePageColors && currentPage?.backgroundColor
      ? currentPage.backgroundColor
      : settings.accentColor || "#92400e";
  const primaryColor =
    usePageColors && currentPage?.foregroundColor
      ? currentPage.foregroundColor
      : settings.primaryColor || "#fef3c7";

  const placeholderColors = [
    "bg-gradient-to-br from-amber-700 to-amber-900",
    "bg-gradient-to-br from-orange-400 to-orange-600",
    "bg-gradient-to-br from-yellow-600 to-yellow-800",
  ];

  const hexToRgba = (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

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
        className="p-4 flex md:hidden flex-col items-center justify-center border-b-2 border-x-2"
        style={{
          background: `linear-gradient(to bottom right, ${accentColor}, ${hexToRgba(accentColor, 0.8)})`,
        }}
      >
        <div className="flex items-center justify-center relative">
          <div
            className="absolute -left-9 w-8 h-8 mr-2 rounded-full border-2 flex items-center justify-center overflow-hidden"
            style={{
              borderColor: hexToRgba(primaryColor, 0.6),
              backgroundColor: hexToRgba(accentColor, 0.9),
            }}
          >
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={`${settings.name} logo`}
                className="w-full h-full object-cover"
              />
            ) : // <div className="text-center">
            //   <svg
            //     className="w-16 h-16 mx-auto"
            //     fill="currentColor"
            //     viewBox="0 0 24 24"
            //     style={{ color: primaryColor }}
            //   >
            //     <path d="M2 21h19v-3H2v3zM20 8H4V6h16v2zm-2-6H6v2h12V2zm-5.96 8.5c.38.76 1.02 1.39 1.79 1.79L12 13.5l-1.83-1.21c.77-.4 1.41-1.03 1.79-1.79h.08z" />
            //     <path d="M12 17.5c-1.84 0-3.48-.81-4.62-2.09C6.87 16.5 6 17.67 6 19h12c0-1.33-.87-2.5-2.38-3.59-1.14 1.28-2.78 2.09-4.62 2.09z" />
            //   </svg>
            // </div>
            null}
          </div>
          <h2
            className="text-2xl font-bold text-center tracking-wide"
            style={{ color: primaryColor }}
          >
            {settings.name || "CAFE"}
          </h2>
        </div>
        <p
          className="text-sm font-medium uppercase tracking-widest"
          style={{ color: hexToRgba(primaryColor, 0.9) }}
        >
          FOOD MENU
        </p>
      </div>
      <div
        className="min-h-screen bg-white flex items-start justify-center p-0"
        style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
      >
        <div className="w-full max-w-6xl mx-auto flex min-h-screen">
          {/* Left Side - Image Placeholders */}
          <div className="w-8 xs:w-[10%] sm:w-1/5 md:w-[32%] bg-gray-100 flex flex-col">
            {/* Logo/Branding Section */}
            <div
              className="p-8 hidden md:flex flex-col items-center justify-center border-b-2 border-x-2"
              style={{
                background: `linear-gradient(to bottom right, ${accentColor}, ${hexToRgba(accentColor, 0.8)})`,
              }}
            >
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32 rounded-full border-4 flex items-center justify-center mb-4 overflow-hidden"
                style={{
                  borderColor: hexToRgba(primaryColor, 0.6),
                  backgroundColor: hexToRgba(accentColor, 0.9),
                }}
              >
                {settings.logoUrl ? (
                  <img
                    src={settings.logoUrl}
                    alt={`${settings.name} logo`}
                    className="w-full h-full object-cover"
                  />
                ) : // <div className="text-center">
                //   <svg
                //     className="w-16 h-16 mx-auto"
                //     fill="currentColor"
                //     viewBox="0 0 24 24"
                //     style={{ color: primaryColor }}
                //   >
                //     <path d="M2 21h19v-3H2v3zM20 8H4V6h16v2zm-2-6H6v2h12V2zm-5.96 8.5c.38.76 1.02 1.39 1.79 1.79L12 13.5l-1.83-1.21c.77-.4 1.41-1.03 1.79-1.79h.08z" />
                //     <path d="M12 17.5c-1.84 0-3.48-.81-4.62-2.09C6.87 16.5 6 17.67 6 19h12c0-1.33-.87-2.5-2.38-3.59-1.14 1.28-2.78 2.09-4.62 2.09z" />
                //   </svg>
                // </div>
                null}
              </div>
              <h2
                className="text-2xl font-bold text-center tracking-wide"
                style={{ color: primaryColor }}
              >
                {settings.name || "CAFE"}
              </h2>
              <p
                className="text-sm font-medium mt-2 uppercase tracking-widest"
                style={{ color: hexToRgba(primaryColor, 0.9) }}
              >
                FOOD MENU
              </p>
            </div>

            {/* Image Placeholders */}
            <div
              className={`flex-1 aspect-square h-[250px] overflow-hidden border-b-2 border-x-2 ${!getAssetUrl("image1") ? placeholderColors[0] : ""}`}
              style={
                !getAssetUrl("image1")
                  ? {
                      background: `linear-gradient(to bottom right, ${hexToRgba(accentColor, 0.7)}, ${hexToRgba(accentColor, 0.9)})`,
                    }
                  : {}
              }
            >
              {getAssetUrl("image1") && (
                <img
                  src={getAssetUrl("image1")}
                  alt="Featured image 1"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div
              className={`flex-1 aspect-square h-[250px] overflow-hidden border-b-2 border-x-2 ${!getAssetUrl("image2") ? placeholderColors[1] : ""}`}
              style={
                !getAssetUrl("image2")
                  ? {
                      background: `linear-gradient(to bottom right, ${hexToRgba(accentColor, 0.5)}, ${hexToRgba(accentColor, 0.7)})`,
                    }
                  : {}
              }
            >
              {getAssetUrl("image2") && (
                <img
                  src={getAssetUrl("image2")}
                  alt="Featured image 2"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div
              className={`flex-1 aspect-square h-[250px] overflow-hidden border-b-2 border-x-2 ${!getAssetUrl("image3") ? placeholderColors[2] : ""}`}
              style={
                !getAssetUrl("image3")
                  ? {
                      background: `linear-gradient(to bottom right, ${hexToRgba(accentColor, 0.6)}, ${hexToRgba(accentColor, 0.8)})`,
                    }
                  : {}
              }
            >
              {getAssetUrl("image3") && (
                <img
                  src={getAssetUrl("image3")}
                  alt="Featured image 3"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Right Side - Menu Content */}
          <div className="flex-1 bg-white p-4 sm:p-8 md:p-12 overflow-y-auto border-r-2">
            {/* Menu Sections */}
            <div className="max-w-2xl">
              {categoryNames.map((categoryName) => (
                <MenuSection
                  key={categoryName}
                  title={categoryName}
                  items={groupedByCategory[categoryName]}
                  onItemClick={onItemClick}
                  accentColor={accentColor}
                  primaryColor={primaryColor}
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
              accentColor={primaryColor}
            />
          </Suspense>
        )}
      </div>
    </>
  );
}
