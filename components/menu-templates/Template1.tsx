import React from 'react';
import { Playfair_Display, Inter } from 'next/font/google';
import { MenuItem, Category, CafeSettings } from '../../app/lib/types';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-inter',
});

interface MenuSectionProps {
  title: string;
  items: Array<{ name: string; price: string }>;
}

const MenuSection = ({ title, items }: MenuSectionProps) => (
  <div className="mb-10">
    <h3 className="text-lg font-bold mb-4 tracking-wide text-[#4a3428] uppercase">{title}</h3>
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-start text-[13px] leading-relaxed">
          <span className="text-[#6b5447] uppercase flex-1">{item.name}</span>
          <span className="font-semibold text-[#4a3428] ml-4">{item.price}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface Template1Props {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
}

export default function Template1({ items, categories, settings }: Template1Props) {
  const groupedByCategory = categories.reduce((acc, category) => {
    const categoryItems = items
      .filter(item => item.categoryId === category.id)
      .map(item => ({
        name: item.name,
        price: `${settings.currency}${item.price.toFixed(2)}`,
      }));
    
    if (categoryItems.length > 0) {
      acc[category.name] = categoryItems;
    }
    return acc;
  }, {} as Record<string, Array<{ name: string; price: string }>>);

  const categoryNames = Object.keys(groupedByCategory);
  const leftColumnCategories = categoryNames.slice(0, 1);
  const rightColumnCategories = categoryNames.slice(1);

  return (
    <div className={`min-h-screen bg-[#2a2a2a] p-6 md:p-12 ${inter.variable}`}>
      <div className="max-w-[700px] mx-auto bg-[#f5f1e8] p-10 md:p-14 rounded-[2.5rem] shadow-2xl">
        <header className="mb-12 flex justify-between items-start">
          <p className="text-sm tracking-[0.2em] font-bold text-[#4a3428] uppercase">PRICE LIST</p>
          <h1 className={`${playfair.variable} font-[family-name:var(--font-playfair)] text-[120px] md:text-[140px] font-black tracking-[-0.02em] leading-[0.85] text-[#4a3428]`}>
            {settings.name.toUpperCase()}
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          <div>
            {leftColumnCategories.map(categoryName => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
              />
            ))}
            
            <div className="my-8 flex items-center justify-center">
              <svg width="280" height="280" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g className="opacity-90">
                  <ellipse cx="90" cy="180" rx="45" ry="50" fill="#4a3428" stroke="#4a3428" strokeWidth="3"/>
                  <path d="M 45 180 Q 45 140 90 140 Q 135 140 135 180" fill="#f5f1e8" stroke="#4a3428" strokeWidth="3"/>
                  <path d="M 135 160 Q 160 160 160 180 Q 160 200 135 200" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round"/>
                  <ellipse cx="90" cy="135" rx="35" ry="15" fill="#4a3428"/>
                  <rect x="85" y="120" width="10" height="20" rx="5" fill="#4a3428"/>
                  <rect x="70" y="160" width="12" height="28" rx="6" fill="#4a3428"/>
                  <rect x="98" y="160" width="12" height="28" rx="6" fill="#4a3428"/>
                  <path d="M 65 195 Q 90 205 115 195" fill="none" stroke="#4a3428" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M 45 170 L 25 185 L 30 195" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M 135 170 L 155 185 L 150 195" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M 70 225 L 65 245 L 75 245" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M 110 225 L 115 245 L 105 245" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
                
                <g className="opacity-90">
                  <path d="M 180 160 L 190 210 L 250 210 L 260 160 Z" fill="#f5f1e8" stroke="#4a3428" strokeWidth="3"/>
                  <path d="M 260 175 Q 280 175 280 190 Q 280 205 260 205" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round"/>
                  <rect x="200" y="175" width="12" height="30" rx="6" fill="#4a3428"/>
                  <rect x="228" y="175" width="12" height="30" rx="6" fill="#4a3428"/>
                  <path d="M 200 150 Q 195 140 200 130" fill="none" stroke="#4a3428" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M 220 145 Q 225 135 220 125" fill="none" stroke="#4a3428" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M 240 150 Q 245 140 240 130" fill="none" stroke="#4a3428" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M 180 180 L 165 170 Q 160 165 165 160" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round"/>
                  <path d="M 260 180 L 275 170 Q 280 165 275 160" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round"/>
                  <path d="M 200 210 L 195 230 L 205 230" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M 240 210 L 245 230 L 235 230" fill="none" stroke="#4a3428" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
              </svg>
            </div>
          </div>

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

        <footer className="mt-12 pt-6 border-t border-[#c9bfb0] flex flex-col md:flex-row justify-between text-[11px] font-bold tracking-wide text-[#6b5447] gap-2">
          <p className="uppercase">{settings.tagline || '456 ARTISAN STREET, BROOKLYN, NY | YOURWEBSITE.COM'}</p>
          <p className="uppercase">OPEN DAILY: 7:00 AM - 9:00 PM</p>
        </footer>
      </div>
    </div>
  );
}
