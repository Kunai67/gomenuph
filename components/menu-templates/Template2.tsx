import React from 'react';
import { MenuItem, Category, CafeSettings } from '../../app/lib/types';

interface MenuSectionProps {
  title: string;
  items: Array<{ name: string; price: string; description?: string }>;
}

const MenuSection = ({ title, items }: MenuSectionProps) => (
  <div className="mb-8">
    <h3 className="text-2xl font-bold mb-4 pb-2 border-b-4 border-[#1c32c7] text-[#1c32c7] uppercase tracking-wide">
      {title}
    </h3>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-start">
          <div className="flex-1">
            <span className="text-[#1c32c7] font-bold uppercase text-base block">
              {item.name}
            </span>
            {item.description && (
              <span className="text-[#1c32c7] text-xs block mt-0.5 opacity-80 uppercase leading-tight">
                {item.description}
              </span>
            )}
          </div>
          <span className="font-bold text-[#1c32c7] ml-4 text-base">{item.price}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface Template2Props {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
}

export default function Template2({ items, categories, settings }: Template2Props) {
  const groupedByCategory = categories.reduce((acc, category) => {
    const categoryItems = items
      .filter(item => item.categoryId === category.id)
      .map(item => ({
        name: item.name,
        price: `${settings.currency}${item.price.toFixed(2)}`,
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
    <div className="min-h-screen bg-[#fff9ea] p-6 md:p-12" style={{ fontFamily: 'Aileron, sans-serif' }}>
      <style jsx global>{`
        @import url('https://fonts.cdnfonts.com/css/aileron');
      `}</style>
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-12 flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-[120px] md:text-[160px] font-black leading-[0.85] text-[#1c32c7] uppercase tracking-tight">
              MENU
            </h1>
          </div>
          <div className="text-right">
            <p className="text-xl md:text-2xl font-bold text-[#1c32c7] italic leading-tight">
              {settings.name}
            </p>
            {settings.tagline && (
              <p className="text-lg md:text-xl font-bold text-[#1c32c7] italic">
                {settings.tagline}
              </p>
            )}
            {/* Coffee cup illustration */}
            <div className="mt-4 flex justify-end">
              <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                  {/* Saucer */}
                  <ellipse cx="70" cy="115" rx="50" ry="8" fill="#1c32c7" opacity="0.3"/>
                  <path d="M 25 115 L 20 120 L 120 120 L 115 115 Z" fill="#1c32c7" opacity="0.2"/>
                  
                  {/* Cup body */}
                  <path d="M 40 50 L 35 100 L 105 100 L 100 50 Z" fill="none" stroke="#1c32c7" strokeWidth="3"/>
                  
                  {/* Coffee inside */}
                  <path d="M 42 60 L 38 95 L 102 95 L 98 60 Z" fill="#1c32c7"/>
                  
                  {/* Cup handle */}
                  <path d="M 100 65 Q 125 65 125 80 Q 125 95 100 95" fill="none" stroke="#1c32c7" strokeWidth="3"/>
                  
                  {/* Steam */}
                  <path d="M 50 45 Q 48 35 50 25" fill="none" stroke="#1c32c7" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 65 40 Q 67 30 65 20" fill="none" stroke="#1c32c7" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 80 45 Q 78 35 80 25" fill="none" stroke="#1c32c7" strokeWidth="2.5" strokeLinecap="round"/>
                  
                  {/* Decorative waves on cup */}
                  <path d="M 45 70 Q 55 73 65 70 Q 75 67 85 70 Q 95 73 100 70" fill="none" stroke="#fff9ea" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 43 80 Q 53 83 63 80 Q 73 77 83 80 Q 93 83 98 80" fill="none" stroke="#fff9ea" strokeWidth="2" strokeLinecap="round"/>
                </g>
              </svg>
            </div>
          </div>
        </header>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
          {/* Left Column */}
          <div>
            {leftColumnCategories.map(categoryName => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
              />
            ))}
            
            {/* Large coffee cup illustration - left side */}
            <div className="my-8 flex items-center justify-start md:justify-center">
              <svg width="280" height="320" viewBox="0 0 280 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                  {/* Large cup body */}
                  <path d="M 60 80 L 40 240 L 200 240 L 180 80 Z" fill="none" stroke="#1c32c7" strokeWidth="4"/>
                  
                  {/* Coffee fill */}
                  <path d="M 65 100 L 48 230 L 192 230 L 175 100 Z" fill="#1c32c7"/>
                  
                  {/* Cup sleeve/band */}
                  <rect x="50" y="140" width="140" height="40" fill="#1c32c7" opacity="0.9"/>
                  <path d="M 55 145 Q 75 148 95 145 Q 115 142 135 145 Q 155 148 175 145" fill="none" stroke="#fff9ea" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 55 155 Q 75 158 95 155 Q 115 152 135 155 Q 155 158 175 155" fill="none" stroke="#fff9ea" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 55 165 Q 75 168 95 165 Q 115 162 135 165 Q 155 168 175 165" fill="none" stroke="#fff9ea" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 55 175 Q 75 178 95 175 Q 115 172 135 175 Q 155 178 175 175" fill="none" stroke="#fff9ea" strokeWidth="2.5" strokeLinecap="round"/>
                  
                  {/* Handle */}
                  <path d="M 180 120 Q 220 120 220 160 Q 220 200 180 200" fill="none" stroke="#1c32c7" strokeWidth="5" strokeLinecap="round"/>
                  
                  {/* Steam lines */}
                  <path d="M 80 70 Q 75 50 80 30" fill="none" stroke="#1c32c7" strokeWidth="3.5" strokeLinecap="round"/>
                  <path d="M 110 65 Q 115 45 110 25" fill="none" stroke="#1c32c7" strokeWidth="3.5" strokeLinecap="round"/>
                  <path d="M 140 70 Q 135 50 140 30" fill="none" stroke="#1c32c7" strokeWidth="3.5" strokeLinecap="round"/>
                  
                  {/* Saucer */}
                  <ellipse cx="120" cy="250" rx="90" ry="15" fill="none" stroke="#1c32c7" strokeWidth="4"/>
                  <path d="M 35 250 L 25 265 L 215 265 L 205 250" fill="none" stroke="#1c32c7" strokeWidth="4"/>
                </g>
              </svg>
            </div>
          </div>

          {/* Right Column */}
          <div>
            {rightColumnCategories.map(categoryName => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t-2 border-[#1c32c7] text-center">
          <p className="text-sm font-bold text-[#1c32c7] uppercase tracking-wide">
            {settings.tagline || 'Enjoy our selection of coffee & desserts'}
          </p>
        </footer>
      </div>
    </div>
  );
}
