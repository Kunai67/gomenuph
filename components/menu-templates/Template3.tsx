import React from 'react';
import { Nunito } from 'next/font/google';
import { MenuItem, Category, CafeSettings } from '../../app/lib/types';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
});

interface MenuSectionProps {
  title: string;
  items: Array<{ name: string; price: string; description?: string }>;
  isItalic?: boolean;
}

const MenuSection = ({ title, items, isItalic = false }: MenuSectionProps) => (
  <div className="mb-8">
    <h3 
      className={`text-4xl font-bold mb-4 text-[#026c20] ${isItalic ? 'italic' : ''}`}
      style={{ fontFamily: 'Genty, cursive' }}
    >
      {title}
    </h3>
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <span className="text-[#026c20] font-bold text-base block">
              {item.name}
            </span>
            {item.description && (
              <span className="text-[#026c20] text-sm block mt-1 leading-snug">
                {item.description}
              </span>
            )}
          </div>
          <span className="font-bold text-[#026c20] text-base whitespace-nowrap">{item.price}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface Template3Props {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
}

export default function Template3({ items, categories, settings }: Template3Props) {
  const groupedByCategory = categories.reduce((acc, category) => {
    const categoryItems = items
      .filter(item => item.categoryId === category.id)
      .map(item => ({
        name: item.name,
        price: `${settings.currency}${item.price.toFixed(1)}`,
        description: item.description || undefined,
      }));
    
    if (categoryItems.length > 0) {
      acc[category.name] = categoryItems;
    }
    return acc;
  }, {} as Record<string, Array<{ name: string; price: string; description?: string }>>);

  const categoryNames = Object.keys(groupedByCategory);
  const leftColumnCategories = categoryNames.slice(0, Math.ceil(categoryNames.length / 2));
  const rightColumnCategories = categoryNames.slice(Math.ceil(categoryNames.length / 2));

  return (
    <div className={`min-h-screen bg-[#026c20] p-6 md:p-12 ${nunito.variable}`} style={{ fontFamily: 'Nunito, sans-serif' }}>
      <style jsx global>{`
        @import url('https://fonts.cdnfonts.com/css/genty');
      `}</style>
      
      <div className="max-w-5xl mx-auto bg-[#fdfbed] rounded-3xl shadow-2xl border-8 border-[#026c20] relative overflow-hidden">
        {/* Decorative corner cuts */}
        <div className="absolute top-0 left-0 w-12 h-12 bg-[#026c20]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}></div>
        <div className="absolute top-0 right-0 w-12 h-12 bg-[#026c20]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}></div>
        <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#026c20]" style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 bg-[#026c20]" style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}></div>
        
        {/* Dotted border */}
        <div className="absolute inset-4 border-2 border-dashed border-[#026c20] rounded-2xl pointer-events-none"></div>
        
        <div className="relative p-8 md:p-12">
          {/* Header */}
          <header className="mb-10 text-center relative">
            <div className="flex justify-between items-start mb-6">
              {/* Left decoration */}
              <div className="flex flex-col items-center gap-2">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Coffee cup */}
                  <ellipse cx="40" cy="55" rx="25" ry="5" fill="#026c20" opacity="0.3"/>
                  <path d="M 25 30 L 22 50 L 58 50 L 55 30 Z" fill="none" stroke="#026c20" strokeWidth="2.5"/>
                  <path d="M 26 35 L 24 48 L 56 48 L 54 35 Z" fill="#026c20" opacity="0.2"/>
                  <path d="M 55 35 Q 65 35 65 42.5 Q 65 50 55 50" fill="none" stroke="#026c20" strokeWidth="2.5"/>
                  
                  {/* Pastries */}
                  <ellipse cx="25" cy="65" rx="12" ry="6" fill="none" stroke="#026c20" strokeWidth="2"/>
                  <path d="M 25 59 Q 30 62 25 65 Q 20 62 25 59" fill="none" stroke="#026c20" strokeWidth="1.5"/>
                  <ellipse cx="50" cy="68" rx="15" ry="7" fill="none" stroke="#026c20" strokeWidth="2"/>
                  <path d="M 50 61 L 45 68 M 50 61 L 55 68" stroke="#026c20" strokeWidth="1.5"/>
                  
                  {/* Fork */}
                  <path d="M 60 65 L 60 75 M 57 65 L 57 70 M 63 65 L 63 70" stroke="#026c20" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                
                {/* Sparkles */}
                <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 15 15 L 17 10 L 19 15 L 24 17 L 19 19 L 17 24 L 15 19 L 10 17 Z" fill="#026c20"/>
                  <path d="M 35 8 L 36 5 L 37 8 L 40 9 L 37 10 L 36 13 L 35 10 L 32 9 Z" fill="#026c20"/>
                  <path d="M 45 18 L 46 16 L 47 18 L 49 19 L 47 20 L 46 22 L 45 20 L 43 19 Z" fill="#026c20"/>
                </svg>
              </div>
              
              {/* Center title */}
              <div className="flex-1 px-4">
                <h1 
                  className="text-7xl md:text-8xl font-bold text-[#026c20] italic leading-none"
                  style={{ fontFamily: 'Genty, cursive' }}
                >
                  Menu
                </h1>
                {/* Wavy underline */}
                <svg width="100%" height="20" viewBox="0 0 400 20" preserveAspectRatio="none" className="mt-2">
                  <path d="M 0 10 Q 50 0 100 10 T 200 10 T 300 10 T 400 10" fill="none" stroke="#026c20" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </div>
              
              {/* Right decoration */}
              <div className="flex flex-col items-center gap-2">
                {/* Sparkles */}
                <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 15 8 L 16 5 L 17 8 L 20 9 L 17 10 L 16 13 L 15 10 L 12 9 Z" fill="#026c20"/>
                  <path d="M 25 18 L 26 16 L 27 18 L 29 19 L 27 20 L 26 22 L 25 20 L 23 19 Z" fill="#026c20"/>
                  <path d="M 45 15 L 47 10 L 49 15 L 54 17 L 49 19 L 47 24 L 45 19 L 40 17 Z" fill="#026c20"/>
                </svg>
                
                {/* Coffee cup and pastries */}
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Coffee cup */}
                  <ellipse cx="40" cy="55" rx="25" ry="5" fill="#026c20" opacity="0.3"/>
                  <path d="M 25 30 L 22 50 L 58 50 L 55 30 Z" fill="none" stroke="#026c20" strokeWidth="2.5"/>
                  <path d="M 26 35 L 24 48 L 56 48 L 54 35 Z" fill="#026c20" opacity="0.2"/>
                  <path d="M 25 35 Q 15 35 15 42.5 Q 15 50 25 50" fill="none" stroke="#026c20" strokeWidth="2.5"/>
                  
                  {/* Steam */}
                  <path d="M 32 25 Q 30 20 32 15" stroke="#026c20" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 40 23 Q 42 18 40 13" stroke="#026c20" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 48 25 Q 46 20 48 15" stroke="#026c20" strokeWidth="2" strokeLinecap="round"/>
                  
                  {/* Pastries */}
                  <ellipse cx="55" cy="65" rx="12" ry="6" fill="none" stroke="#026c20" strokeWidth="2"/>
                  <path d="M 55 59 Q 60 62 55 65 Q 50 62 55 59" fill="none" stroke="#026c20" strokeWidth="1.5"/>
                  <ellipse cx="30" cy="68" rx="15" ry="7" fill="none" stroke="#026c20" strokeWidth="2"/>
                  <path d="M 30 61 L 25 68 M 30 61 L 35 68" stroke="#026c20" strokeWidth="1.5"/>
                  
                  {/* Fork */}
                  <path d="M 20 65 L 20 75 M 17 65 L 17 70 M 23 65 L 23 70" stroke="#026c20" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          </header>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
            {/* Left Column */}
            <div>
              {leftColumnCategories.map((categoryName, idx) => (
                <MenuSection
                  key={categoryName}
                  title={categoryName}
                  items={groupedByCategory[categoryName]}
                  isItalic={true}
                />
              ))}
            </div>

            {/* Right Column */}
            <div>
              {rightColumnCategories.map((categoryName, idx) => (
                <MenuSection
                  key={categoryName}
                  title={categoryName}
                  items={groupedByCategory[categoryName]}
                  isItalic={true}
                />
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-10 pt-6 text-center">
            {/* Wavy line */}
            <svg width="100%" height="15" viewBox="0 0 400 15" preserveAspectRatio="none" className="mb-3">
              <path d="M 0 7.5 Q 25 0 50 7.5 T 100 7.5 T 150 7.5 T 200 7.5 T 250 7.5 T 300 7.5 T 350 7.5 T 400 7.5" fill="none" stroke="#026c20" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <p className="text-sm font-bold text-[#026c20]">
              {settings.tagline || '123 Anywhere St., Any City, ST 12345'}
            </p>
            {/* Wavy line */}
            <svg width="100%" height="15" viewBox="0 0 400 15" preserveAspectRatio="none" className="mt-3">
              <path d="M 0 7.5 Q 25 0 50 7.5 T 100 7.5 T 150 7.5 T 200 7.5 T 250 7.5 T 300 7.5 T 350 7.5 T 400 7.5" fill="none" stroke="#026c20" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </footer>
        </div>
      </div>
    </div>
  );
}
