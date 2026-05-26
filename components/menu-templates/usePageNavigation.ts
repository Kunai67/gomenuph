import { useState, useEffect, useMemo } from 'react';
import { MenuPage, Category, MenuItem } from '../../app/lib/types';

export function usePageNavigation(
  pages: MenuPage[] | undefined,
  categories: Category[],
  items: MenuItem[],
  activePage: string | null | undefined,
  onPageChange?: (pageId: string) => void
) {
  const [localActivePage, setLocalActivePage] = useState<string | null>(null);

  useEffect(() => {
    if (activePage) {
      setLocalActivePage(activePage);
    } else if (pages && pages.length > 0) {
      setLocalActivePage(pages[0].id);
    }
  }, [activePage, pages]);

  const currentPageIndex = useMemo(() => {
    if (!pages) return -1;
    return pages.findIndex((p) => p.id === localActivePage);
  }, [pages, localActivePage]);

  const currentPage = useMemo(() => {
    if (!pages || currentPageIndex === -1) return null;
    return pages[currentPageIndex];
  }, [pages, currentPageIndex]);

  const pageCategories = useMemo(() => {
    return categories.filter((c) => c.pageId === localActivePage);
  }, [categories, localActivePage]);

  const pageItems = useMemo(() => {
    const pageCategoryIds = pageCategories.map((c) => c.id);
    return items.filter((i) => pageCategoryIds.includes(i.categoryId));
  }, [items, pageCategories]);

  const goToPreviousPage = () => {
    if (!pages || currentPageIndex <= 0) return;
    const newPageId = pages[currentPageIndex - 1].id;
    setLocalActivePage(newPageId);
    onPageChange?.(newPageId);
  };

  const goToNextPage = () => {
    if (!pages || currentPageIndex >= pages.length - 1) return;
    const newPageId = pages[currentPageIndex + 1].id;
    setLocalActivePage(newPageId);
    onPageChange?.(newPageId);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPreviousPage();
      } else if (e.key === 'ArrowRight') {
        goToNextPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPageIndex, pages]);

  useEffect(() => {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX;
      const swipeThreshold = 50;
      if (touchStartX - touchEndX > swipeThreshold) {
        goToNextPage();
      } else if (touchEndX - touchStartX > swipeThreshold) {
        goToPreviousPage();
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentPageIndex, pages]);

  return {
    currentPageIndex,
    currentPage,
    pageCategories,
    pageItems,
    goToPreviousPage,
    goToNextPage,
  };
}
