import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MenuPage } from '../../app/lib/types';

interface PageNavigationProps {
  pages: MenuPage[];
  currentPageIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  accentColor?: string;
  theme?: 'light' | 'dark';
}

export default function PageNavigation({
  pages,
  currentPageIndex,
  onPrevious,
  onNext,
  accentColor = '#ef4444',
  theme = 'light',
}: PageNavigationProps) {
  if (pages.length <= 1) return null;

  const canGoPrevious = currentPageIndex > 0;
  const canGoNext = currentPageIndex < pages.length - 1;

  const buttonClass = theme === 'dark'
    ? 'bg-zinc-800/90 text-zinc-100 hover:bg-zinc-700 shadow-lg'
    : 'bg-white/90 text-zinc-900 hover:bg-white shadow-lg';

  const disabledClass = 'opacity-0 pointer-events-none';

  return (
    <>
      {canGoPrevious && (
        <button
          onClick={onPrevious}
          className={`fixed left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full transition-all ${buttonClass} backdrop-blur-sm`}
          aria-label="Previous page"
        >
          <ChevronLeft size={24} />
        </button>
      )}
      
      {canGoNext && (
        <button
          onClick={onNext}
          className={`fixed right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full transition-all ${buttonClass} backdrop-blur-sm`}
          aria-label="Next page"
        >
          <ChevronRight size={24} />
        </button>
      )}
    </>
  );
}
