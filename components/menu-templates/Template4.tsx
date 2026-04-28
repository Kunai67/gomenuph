import React from 'react';
import { Nunito_Sans } from 'next/font/google';
import { MenuItem, Category, CafeSettings } from '../../app/lib/types';

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-nunito-sans',
});

interface MenuSectionProps {
  title: string;
  items: Array<{ name: string; price: string }>;
}

const MenuSection = ({ title, items }: MenuSectionProps) => (
  <div className="mb-8">
    <h3 
      className="text-5xl font-bold mb-6 text-[#454b1f]"
      style={{ fontFamily: 'Klose Slab, serif' }}
    >
      {title}
    </h3>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-center text-lg">
          <span className="text-black font-normal">{item.name}</span>
          <span className="font-semibold text-black">{item.price}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface Template4Props {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
}

export default function Template4({ items, categories, settings }: Template4Props) {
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

  return (
    <div className={`min-h-screen bg-[#eadeca] ${nunitoSans.variable}`} style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
      <style jsx global>{`
        @import url('https://fonts.cdnfonts.com/css/cubao');
        @import url('https://fonts.cdnfonts.com/css/klose');
      `}</style>
      
      <div className="flex min-h-screen">
        {/* Left sidebar with "MENU" text */}
        <div className="w-48 bg-[#454b1f] relative flex items-center justify-center">
          {/* Decorative cutouts */}
          <div className="absolute top-0 left-0 right-0 h-40 bg-[#454b1f] relative">
            <div className="absolute bottom-0 left-8 w-12 h-8 bg-[#eadeca] rounded-t-full"></div>
            <div className="absolute bottom-0 right-8 w-12 h-8 bg-[#eadeca] rounded-t-full"></div>
          </div>
          
          <div className="absolute top-44 left-0 right-0 h-32 bg-[#454b1f] relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-12 w-24 h-12 bg-[#eadeca] rounded-r-full"></div>
            <div className="absolute top-1/2 -translate-y-1/2 right-12 w-24 h-12 bg-[#eadeca] rounded-l-full"></div>
          </div>
          
          <div className="absolute top-80 left-0 right-0 h-40 bg-[#454b1f] relative">
            <div className="absolute top-0 left-8 w-12 h-8 bg-[#eadeca] rounded-b-full"></div>
            <div className="absolute top-0 right-8 w-12 h-8 bg-[#eadeca] rounded-b-full"></div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-[#454b1f] relative overflow-hidden">
            <div className="absolute top-8 left-8 w-16 h-16 bg-[#eadeca] rounded-full"></div>
            <div className="absolute top-8 right-8 w-16 h-16 bg-[#eadeca] rounded-full"></div>
            
            {/* Cat with stacked cups illustration */}
            <svg width="120" height="200" viewBox="0 0 120 200" className="absolute bottom-4 left-1/2 -translate-x-1/2">
              {/* Bottom cup */}
              <ellipse cx="60" cy="145" rx="30" ry="6" fill="#eadeca" opacity="0.3"/>
              <path d="M 35 120 L 32 140 L 88 140 L 85 120 Z" fill="none" stroke="#eadeca" strokeWidth="2.5"/>
              <path d="M 85 125 Q 100 125 100 132.5 Q 100 140 85 140" fill="none" stroke="#eadeca" strokeWidth="2.5"/>
              
              {/* Middle cup */}
              <ellipse cx="60" cy="120" rx="25" ry="5" fill="#eadeca" opacity="0.3"/>
              <path d="M 40 100 L 38 115 L 82 115 L 80 100 Z" fill="none" stroke="#eadeca" strokeWidth="2.5"/>
              <path d="M 40 105 Q 30 105 30 110 Q 30 115 40 115" fill="none" stroke="#eadeca" strokeWidth="2.5"/>
              
              {/* Top cup/plate */}
              <ellipse cx="60" cy="100" rx="28" ry="5" fill="none" stroke="#eadeca" strokeWidth="2"/>
              
              {/* Cat holding everything */}
              <g transform="translate(0, 150)">
                {/* Body */}
                <ellipse cx="60" cy="35" rx="18" ry="25" fill="#000"/>
                {/* Head */}
                <circle cx="60" cy="10" r="12" fill="#000"/>
                {/* Ears */}
                <path d="M 52 5 L 48 -2 L 55 2" fill="#000"/>
                <path d="M 68 5 L 72 -2 L 65 2" fill="#000"/>
                {/* Eyes */}
                <circle cx="56" cy="9" r="2.5" fill="#fff"/>
                <circle cx="64" cy="9" r="2.5" fill="#fff"/>
                <circle cx="56" cy="9" r="1.5" fill="#000"/>
                <circle cx="64" cy="9" r="1.5" fill="#000"/>
                {/* Arms up */}
                <ellipse cx="45" cy="25" rx="4" ry="12" fill="#000" transform="rotate(-20 45 25)"/>
                <ellipse cx="75" cy="25" rx="4" ry="12" fill="#000" transform="rotate(20 75 25)"/>
                {/* Paws */}
                <circle cx="42" cy="15" r="5" fill="#000"/>
                <circle cx="78" cy="15" r="5" fill="#000"/>
                {/* Tail */}
                <path d="M 75 45 Q 85 50 90 60" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round"/>
              </g>
            </svg>
          </div>
          
          {/* Vertical MENU text */}
          <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#eadeca] text-8xl font-black tracking-wider"
            style={{ 
              fontFamily: 'Cubao, sans-serif',
              writingMode: 'vertical-rl',
              textOrientation: 'upright',
              letterSpacing: '0.5rem'
            }}
          >
            MENU
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 relative">
          {/* Dotted border */}
          <div className="absolute inset-6 border-2 border-dashed border-black pointer-events-none"></div>
          
          <div className="p-12 pt-16">
            {/* Cat in cup illustration - top right */}
            <div className="absolute top-8 right-12">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Cup */}
                <ellipse cx="60" cy="95" rx="35" ry="7" fill="#000" opacity="0.1"/>
                <path d="M 30 50 L 25 90 L 95 90 L 90 50 Z" fill="none" stroke="#000" strokeWidth="2.5"/>
                <path d="M 90 60 Q 110 60 110 75 Q 110 90 90 90" fill="none" stroke="#000" strokeWidth="2.5"/>
                
                {/* Cat in cup */}
                <g>
                  {/* Head */}
                  <ellipse cx="60" cy="55" rx="20" ry="18" fill="#000"/>
                  {/* Ears */}
                  <path d="M 45 45 L 40 30 L 50 42" fill="#000"/>
                  <path d="M 75 45 L 80 30 L 70 42" fill="#000"/>
                  {/* Eyes */}
                  <circle cx="52" cy="52" r="4" fill="#fff"/>
                  <circle cx="68" cy="52" r="4" fill="#fff"/>
                  <circle cx="52" cy="52" r="2" fill="#000"/>
                  <circle cx="68" cy="52" r="2" fill="#000"/>
                  {/* Nose */}
                  <circle cx="60" cy="60" r="2" fill="#fff"/>
                  {/* Whiskers */}
                  <path d="M 40 55 L 25 53" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M 40 58 L 25 60" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M 80 55 L 95 53" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M 80 58 L 95 60" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
                  {/* Paws on rim */}
                  <ellipse cx="45" cy="72" rx="6" ry="8" fill="#000"/>
                  <ellipse cx="75" cy="72" rx="6" ry="8" fill="#000"/>
                </g>
              </svg>
            </div>

            {/* Menu sections */}
            <div className="max-w-2xl">
              {categoryNames.map((categoryName, idx) => (
                <div key={categoryName}>
                  <MenuSection
                    title={categoryName}
                    items={groupedByCategory[categoryName]}
                  />
                  
                  {/* Horizontal dashed line between sections */}
                  {idx < categoryNames.length - 1 && (
                    <div className="border-t-2 border-dashed border-black my-8"></div>
                  )}
                  
                  {/* Cat with pastry illustration - after first section */}
                  {idx === 0 && categoryNames.length > 1 && (
                    <div className="flex justify-end my-8 mr-8">
                      <svg width="140" height="120" viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Cat sitting */}
                        <g>
                          {/* Body */}
                          <ellipse cx="90" cy="80" rx="22" ry="30" fill="#000"/>
                          {/* Head */}
                          <circle cx="90" cy="50" r="18" fill="#000"/>
                          {/* Ears */}
                          <path d="M 78 42 L 72 28 L 82 40" fill="#000"/>
                          <path d="M 102 42 L 108 28 L 98 40" fill="#000"/>
                          {/* Eyes */}
                          <circle cx="84" cy="48" r="3" fill="#fff"/>
                          <circle cx="96" cy="48" r="3" fill="#fff"/>
                          {/* Tail */}
                          <path d="M 110 85 Q 125 80 130 90 Q 128 100 120 95" fill="#000"/>
                          {/* Front paw */}
                          <ellipse cx="78" cy="105" rx="6" ry="10" fill="#000"/>
                          <ellipse cx="102" cy="105" rx="6" ry="10" fill="#000"/>
                        </g>
                        
                        {/* Croissant */}
                        <g>
                          <path d="M 20 85 Q 15 75 25 70 Q 35 65 45 70 Q 50 75 48 82 Q 46 88 40 90 Q 30 92 20 85" fill="none" stroke="#000" strokeWidth="2"/>
                          <path d="M 25 75 Q 30 72 35 75" fill="none" stroke="#000" strokeWidth="1.5"/>
                          <path d="M 27 80 Q 32 78 37 80" fill="none" stroke="#000" strokeWidth="1.5"/>
                        </g>
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
