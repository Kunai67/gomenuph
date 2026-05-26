"use client";

import React, { lazy, Suspense } from "react";
import { MenuItem, Category, CafeSettings } from "../../app/lib/types";
import Image from "next/image";
import { MenuTemplateProps } from "./index";
import { usePageNavigation } from "./usePageNavigation";
import PageNavigation from "./PageNavigation";

const Template2Modal = lazy(() => import("./Template2Modal"));

interface MenuSectionProps {
  title: string;
  items: Array<{ name: string; price: string; description?: string; originalItem: MenuItem }>;
  onItemClick: (item: MenuItem) => void;
}

const MenuSection = ({ title, items, onItemClick }: MenuSectionProps) => (
  <div className="mb-8">
    <h3 className="text-[19px] md:text-[22px] lg:text-[24px] font-bold mb-4 pb-2 border-b-4 border-[#1c32c7] text-[#1c32c7] uppercase tracking-wide">
      {title}
    </h3>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li 
          key={index} 
          className="flex justify-between items-start cursor-pointer hover:bg-[#1c32c7]/5 p-2 -mx-2 rounded transition focus:outline-none focus:bg-[#1c32c7]/10 focus:ring-1 focus:ring-[#1c32c7]/30"
          onClick={() => onItemClick(item.originalItem)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onItemClick(item.originalItem);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`View details for ${item.name}`}
        >
          <div className="flex-1">
            <span className="text-[14px] md:text-[16px] lg:text-[18px] text-[#1c32c7] font-bold uppercase block">
              {item.name}
            </span>
            {item.description && (
              <span className="text-[8px] md:text-[9px] lg:text-[10px] text-[#1c32c7] block mt-0.5 opacity-80 uppercase leading-tight">
                {item.description}
              </span>
            )}
          </div>
          <span className="font-bold text-[#1c32c7] ml-4 text-[14px] md:text-[16px] lg:text-[18px]">
            {item.price}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default function Template2({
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

  const displayCategories = pages && pages.length > 0 ? pageCategories : categories;
  const displayItems = pages && pages.length > 0 ? pageItems : items;

  const groupedByCategory = displayCategories.reduce(
    (acc, category) => {
      const categoryItems = displayItems
        .filter((item) => item.categoryId === category.id)
        .map((item) => ({
          name: item.name,
          price: `${settings.currency}${item.price.toFixed(2)}`,
          description: item.description || undefined,
          originalItem: item,
        }));

      if (categoryItems.length > 0) {
        acc[category.name] = categoryItems;
      }
      return acc;
    },
    {} as Record<
      string,
      Array<{ name: string; price: string; description?: string; originalItem: MenuItem }>
    >,
  );

  const categoryNames = Object.keys(groupedByCategory);
  const leftColumnCategories = categoryNames.slice(
    0,
    Math.ceil(categoryNames.length / 2),
  );
  const rightColumnCategories = categoryNames.slice(
    Math.ceil(categoryNames.length / 2),
  );

  return (
    <>
      {pages && pages.length > 1 && (
        <PageNavigation
          pages={pages}
          currentPageIndex={currentPageIndex}
          onPrevious={goToPreviousPage}
          onNext={goToNextPage}
          accentColor={settings.accentColor || "#1c32c7"}
          theme="light"
        />
      )}
      <div
        className="bg-gray-100 flex items-center justify-center p-4 md:p-8"
        style={{ fontFamily: "Aileron, sans-serif" }}
      >
        <style jsx global>{`
          @import url("https://fonts.cdnfonts.com/css/aileron");
        `}</style>

        <div
          className="bg-[#fff9ea] w-full max-w-[794px] mx-auto p-8 md:p-12 lg:p-16 relative"
          style={{ aspectRatio: "210 / 297", minHeight: "800px" }}
        >
        {/* Header */}
        <header className="mb-6 md:mb-12 flex justify-between items-start flex-col sm:flex-row">
          <div className="flex-1">
            <h1 className="text-[80px] xxs:text-[96px] xs:text-[124px] md:text-[140px] lg:text-[160px] letter-spacing-[-5px] font-black leading-[0.85] text-[#1c32c7] uppercase tracking-tight">
              MENU
            </h1>
          </div>
          <div className="text-right mt-2">
            <p className="text-[20px] md:text-[24px] lg:text-[26px] font-bold text-[#1c32c7] italic leading-tight">
              {settings.name}
            </p>
            {settings.tagline && (
              <p className="text-lg md:text-xl font-bold text-[#1c32c7] italic">
                {settings.tagline}
              </p>
            )}
          </div>
        </header>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
          {/* Left Column */}
          <div>
            {leftColumnCategories.map((categoryName) => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
                onItemClick={onItemClick}
              />
            ))}
          </div>

          {/* Right Column */}
          <div>
            <div className="flex justify-center z-10 absolute top-14 right-0 sm:right-[10%] md:top-0 md:right-0 md:-mt-32 md:relative">
              <Image
                src="/menu-templates/Template2/1.png"
                alt="Template2 Mascot 1"
                width={600}
                height={400}
                className="w-24 xxs:w-36 xs:w-40 :w-36 md:w-44 h-auto"
              />
            </div>
            {rightColumnCategories.map((categoryName) => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
                onItemClick={onItemClick}
              />
            ))}
            <div className="flex items-center justify-center sm:justify-end relative z-10 -mt-8 -mr-10">
              <Image
                src="/menu-templates/Template2/3.png"
                alt="Template2 Mascot 3"
                width={600}
                height={400}
                className="w-16 sm:w-20 md:w-28 h-auto aspect-square transform-[scaleX(-1)]"
              />
              <Image
                src="/menu-templates/Template2/2.png"
                alt="Template2 Mascot 2"
                width={600}
                height={400}
                className="w-24 sm:w-32 md:w-44 aspect-square"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-4 sm:mt-12 pt-6 border-t-2 border-[#1c32c7] text-center">
          <p className="text-sm font-bold text-[#1c32c7] uppercase tracking-wide">
            {settings.tagline || settings.name}
          </p>
        </footer>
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
