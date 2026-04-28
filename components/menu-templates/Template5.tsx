import React from 'react';
import { MenuItem, Category, CafeSettings } from '../../app/lib/types';

interface MenuSectionProps {
  title: string;
  items: Array<{ name: string; price: string }>;
}

const MenuSection = ({ title, items }: MenuSectionProps) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 mb-5">
      <h3 
        className="text-5xl font-bold text-white"
        style={{ fontFamily: 'WC Mano Negra Bold, cursive' }}
      >
        {title}
      </h3>
      {/* Arrow decoration */}
      <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="mt-2">
        <path d="M 5 20 L 45 20 M 35 10 L 45 20 L 35 30" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    {/* Underline */}
    <div className="w-48 h-1 bg-white mb-5 -mt-3"></div>
    
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-baseline">
          <span 
            className="text-white text-2xl"
            style={{ fontFamily: 'Slopes, cursive' }}
          >
            {item.name}
          </span>
          <span 
            className="text-white text-2xl ml-4"
            style={{ fontFamily: 'Slopes, cursive' }}
          >
            {item.price}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

interface Template5Props {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
}

export default function Template5({ items, categories, settings }: Template5Props) {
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
  const leftColumnCategories = categoryNames.slice(0, Math.ceil(categoryNames.length / 2));
  const rightColumnCategories = categoryNames.slice(Math.ceil(categoryNames.length / 2));

  return (
    <div className="min-h-screen bg-[#2a2a2a] p-8 md:p-12 relative overflow-hidden">
      <style jsx global>{`
        @import url('https://fonts.cdnfonts.com/css/wc-mano-negra-bta');
        @import url('https://fonts.cdnfonts.com/css/slopes');
      `}</style>
      
      {/* Texture overlay */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <header className="mb-12 flex justify-between items-start">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              {/* Coffee cup icon */}
              <ellipse cx="25" cy="42" rx="15" ry="3" fill="white" opacity="0.3"/>
              <path d="M 12 20 L 10 38 L 40 38 L 38 20 Z" fill="none" stroke="white" strokeWidth="2"/>
              <path d="M 38 25 Q 46 25 46 31 Q 46 37 38 37" fill="none" stroke="white" strokeWidth="2"/>
              {/* Steam */}
              <path d="M 18 15 Q 16 10 18 5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M 25 13 Q 27 8 25 3" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M 32 15 Q 30 10 32 5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span 
              className="text-white text-xl uppercase tracking-wider"
              style={{ fontFamily: 'Slopes, cursive' }}
            >
              {settings.name}
            </span>
          </div>

          {/* Menu title */}
          <div className="text-right">
            <h1 
              className="text-8xl md:text-9xl font-bold text-white leading-none"
              style={{ fontFamily: 'WC Mano Negra Bold, cursive' }}
            >
              Menu
            </h1>
            {/* Underline decoration */}
            <svg width="100%" height="20" viewBox="0 0 300 20" preserveAspectRatio="none" className="mt-2">
              <path d="M 0 10 Q 75 5 150 10 T 300 10" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Decorative coffee bean */}
          <svg width="60" height="80" viewBox="0 0 60 80" fill="none" className="absolute top-0 right-0 mt-2 mr-32">
            <ellipse cx="30" cy="40" rx="15" ry="25" fill="none" stroke="white" strokeWidth="2"/>
            <path d="M 30 20 Q 35 40 30 60" stroke="white" strokeWidth="2"/>
          </svg>
        </header>

        {/* Horizontal line */}
        <div className="w-full h-0.5 bg-white mb-12"></div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0 relative">
          {/* Decorative coffee beans - left */}
          <svg width="80" height="120" viewBox="0 0 80 120" fill="none" className="absolute -left-12 top-20 opacity-50">
            <ellipse cx="30" cy="30" rx="12" ry="20" fill="none" stroke="white" strokeWidth="2" transform="rotate(-20 30 30)"/>
            <path d="M 30 15 Q 33 30 30 45" stroke="white" strokeWidth="1.5" transform="rotate(-20 30 30)"/>
            <ellipse cx="50" cy="70" rx="10" ry="16" fill="none" stroke="white" strokeWidth="2" transform="rotate(15 50 70)"/>
            <path d="M 50 58 Q 52 70 50 82" stroke="white" strokeWidth="1.5" transform="rotate(15 50 70)"/>
            <ellipse cx="20" cy="95" rx="11" ry="18" fill="none" stroke="white" strokeWidth="2" transform="rotate(-30 20 95)"/>
            <path d="M 20 82 Q 23 95 20 108" stroke="white" strokeWidth="1.5" transform="rotate(-30 20 95)"/>
          </svg>

          {/* Left Column */}
          <div>
            {leftColumnCategories.map((categoryName) => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="relative">
            {rightColumnCategories.map((categoryName, idx) => (
              <MenuSection
                key={categoryName}
                title={categoryName}
                items={groupedByCategory[categoryName]}
              />
            ))}

            {/* Coffee cup illustration */}
            <div className="mt-8">
              <svg width="180" height="140" viewBox="0 0 180 140" fill="none">
                {/* Saucer */}
                <ellipse cx="90" cy="120" rx="60" ry="10" fill="none" stroke="white" strokeWidth="3"/>
                <path d="M 35 120 L 30 130 L 150 130 L 145 120" fill="none" stroke="white" strokeWidth="3"/>
                
                {/* Cup */}
                <path d="M 50 60 L 45 115 L 135 115 L 130 60 Z" fill="none" stroke="white" strokeWidth="3"/>
                
                {/* Coffee inside */}
                <path d="M 52 70 L 48 110 L 132 110 L 128 70 Z" fill="white" opacity="0.2"/>
                
                {/* Handle */}
                <path d="M 130 75 Q 155 75 155 95 Q 155 115 130 115" fill="none" stroke="white" strokeWidth="3"/>
                
                {/* Decorative lines on cup */}
                <path d="M 55 85 Q 90 88 125 85" stroke="white" strokeWidth="2" fill="none"/>
                <path d="M 53 95 Q 90 98 127 95" stroke="white" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Coffee beans decoration - right */}
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="absolute -right-8 bottom-32 opacity-50">
              <ellipse cx="30" cy="30" rx="15" ry="22" fill="none" stroke="white" strokeWidth="2" transform="rotate(25 30 30)"/>
              <path d="M 30 12 Q 34 30 30 48" stroke="white" strokeWidth="1.5" transform="rotate(25 30 30)"/>
              <ellipse cx="65" cy="25" rx="12" ry="18" fill="none" stroke="white" strokeWidth="2" transform="rotate(-15 65 25)"/>
              <path d="M 65 10 Q 68 25 65 40" stroke="white" strokeWidth="1.5" transform="rotate(-15 65 25)"/>
              <ellipse cx="50" cy="65" rx="14" ry="20" fill="none" stroke="white" strokeWidth="2" transform="rotate(40 50 65)"/>
              <path d="M 50 50 Q 53 65 50 80" stroke="white" strokeWidth="1.5" transform="rotate(40 50 65)"/>
            </svg>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="w-full h-0.5 bg-white mt-12 mb-8"></div>

        {/* Decorative leaves - bottom left */}
        <svg width="200" height="150" viewBox="0 0 200 150" fill="none" className="absolute bottom-8 left-0 opacity-40">
          <path d="M 20 100 Q 30 70 50 50 Q 40 60 30 80 Q 25 90 20 100" fill="none" stroke="white" strokeWidth="2"/>
          <path d="M 50 120 Q 70 90 100 70 Q 85 85 65 105 Q 55 115 50 120" fill="none" stroke="white" strokeWidth="2"/>
          <path d="M 30 130 Q 50 110 80 95 Q 65 105 45 120 Q 35 127 30 130" fill="none" stroke="white" strokeWidth="2"/>
          {/* Decorative circles/berries */}
          <circle cx="25" cy="95" r="4" fill="white"/>
          <circle cx="45" cy="115" r="3" fill="white"/>
          <circle cx="35" cy="125" r="3.5" fill="white"/>
          <circle cx="55" cy="105" r="3" fill="white"/>
        </svg>
      </div>
    </div>
  );
}
