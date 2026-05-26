"use client";

import { use, useEffect, useMemo, useState, lazy, Suspense } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { notFound, useSearchParams } from "next/navigation";
import { supabaseStore } from "../../lib/supabase-store";
import { MenuItem, Category, CafeSettings, MenuPage } from "../../lib/types";
import { getDeviceType, getOrCreateDeviceId } from "../../lib/analytics-utils";
import { getMenuTemplate } from "../../../components/menu-templates";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const ItemDetailModal = lazy(() => import("../../components/ItemDetailModal"));

export default function MainMenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const searchParams = useSearchParams();
  const isPreview = searchParams.get('preview') === 'true';
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<CafeSettings | null>(null);
  const [pages, setPages] = useState<MenuPage[]>([]);
  const [activePage, setActivePage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [venueId, setVenueId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedVenueId = await supabaseStore.getVenueBySlug(slug);
        if (!fetchedVenueId) {
          notFound();
          return;
        }
        setVenueId(fetchedVenueId);
        const [itemsData, categoriesData, settingsData, pagesData] = await Promise.all([
          supabaseStore.getItems(fetchedVenueId),
          supabaseStore.getCategories(fetchedVenueId),
          supabaseStore.getSettings(fetchedVenueId),
          supabaseStore.getMenuPages(fetchedVenueId),
        ]);
        setItems(itemsData);
        setCategories(categoriesData);
        setSettings(settingsData);
        setPages(pagesData);
        if (pagesData.length > 0) {
          setActivePage(pagesData[0].id);
        }
        setLoading(false);

        if (!isPreview) {
          const deviceId = getOrCreateDeviceId();
          const deviceType = getDeviceType();

          // Track menu view via API route (bypasses RLS for non-authenticated users)
          fetch("/api/track-menu-view", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              venueId: fetchedVenueId,
              deviceId,
              deviceType,
            }),
          }).catch((err) => {
            console.error("Failed to track menu view:", err);
          });

          // Show toast for first-time visitors
          const hasSeenToast = localStorage.getItem("gomenu_seen_toast");
          if (!hasSeenToast) {
            setTimeout(() => {
              toast.info("Click on items to see details", {
                duration: 4000,
                position: "top-center",
              });
              localStorage.setItem("gomenu_seen_toast", "true");
            }, 1000);
          }
        }

      } catch (err) {
        setError("Failed to load menu");
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, [slug, isPreview]);

  useEffect(() => {
    if (settings?.fontFamily && settings.fontFamily !== "Inter") {
      const linkId = "google-font-link";
      let link = document.getElementById(linkId) as HTMLLinkElement;
      
      if (!link) {
        link = document.createElement("link");
        link.id = linkId;
        link.rel = "stylesheet";
        document.head.appendChild(link);
      }
      
      link.href = `https://fonts.googleapis.com/css2?family=${settings.fontFamily.replace(/ /g, "+")}:wght@400;500;600;700&display=swap`;
    }
  }, [settings?.fontFamily]);

  const currentPageIndex = useMemo(() => {
    return pages.findIndex((p) => p.id === activePage);
  }, [pages, activePage]);

  const currentPage = useMemo(() => {
    return pages[currentPageIndex];
  }, [pages, currentPageIndex]);

  const canGoPrevious = currentPageIndex > 0;
  const canGoNext = currentPageIndex < pages.length - 1;

  const goToPreviousPage = () => {
    if (canGoPrevious) {
      setActivePage(pages[currentPageIndex - 1].id);
      setActiveCategory("all");
    }
  };

  const goToNextPage = () => {
    if (canGoNext) {
      setActivePage(pages[currentPageIndex + 1].id);
      setActiveCategory("all");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPreviousPage();
      } else if (e.key === "ArrowRight") {
        goToNextPage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPageIndex, pages]);

  useEffect(() => {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    };

    const handleSwipe = () => {
      const swipeThreshold = 50;
      if (touchStartX - touchEndX > swipeThreshold) {
        goToNextPage();
      } else if (touchEndX - touchStartX > swipeThreshold) {
        goToPreviousPage();
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentPageIndex, pages]);

  const pageCategories = useMemo(() => {
    return categories.filter((c) => c.pageId === activePage);
  }, [categories, activePage]);

  const filteredItems = useMemo(() => {
    const pageCategoryIds = pageCategories.map((c) => c.id);
    const pageItems = items.filter((i) => pageCategoryIds.includes(i.categoryId));
    if (activeCategory === "all") return pageItems;
    return pageItems.filter((i) => i.categoryId === activeCategory);
  }, [items, activeCategory, pageCategories]);

  const grouped = useMemo(() => {
    const map: Record<string, MenuItem[]> = {};
    filteredItems.forEach((item) => {
      if (!map[item.categoryId]) map[item.categoryId] = [];
      map[item.categoryId].push(item);
    });
    return map;
  }, [filteredItems]);

  const pageTheme = useMemo(() => {
    const theme: React.CSSProperties = {};
    
    if (currentPage?.useCustomTheme) {
      theme.color = currentPage.foregroundColor;
      theme.backgroundColor = currentPage.backgroundColor;
    } else if (settings?.template === "custom") {
      if (settings.primaryColor) theme.color = settings.primaryColor;
      if (settings.accentColor) theme.backgroundColor = settings.accentColor;
    }
    
    return theme;
  }, [currentPage, settings]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-zinc-950">
        <p className="text-zinc-500">Loading menu...</p>
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-zinc-950">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
          <h2 className="font-semibold">Error</h2>
          <p className="mt-1 text-sm">{error || "Menu not found"}</p>
        </div>
      </div>
    );
  }

  const templateStyles: Record<string, string> = {
    basic: "bg-white text-zinc-900",
    modern: "bg-zinc-950 text-zinc-100",
    warm: "bg-amber-50 text-amber-950",
    elegant: "bg-slate-50 text-slate-900",
    vibrant: "bg-gradient-to-br from-purple-50 to-pink-50 text-purple-900",
    minimalist: "bg-neutral-50 text-neutral-900",
    rustic: "bg-stone-100 text-stone-900",
    custom: "",
  };

  const cardStyles: Record<string, string> = {
    basic: "border border-zinc-200 rounded-xl bg-white",
    modern: "border border-zinc-800 rounded-xl bg-zinc-900",
    warm: "border border-amber-200 rounded-xl bg-white",
    elegant: "border border-slate-200 rounded-2xl bg-white shadow-sm",
    vibrant: "border-2 border-purple-200 rounded-2xl bg-white shadow-lg",
    minimalist: "border-b border-neutral-200 rounded-none bg-transparent",
    rustic: "border-2 border-stone-300 rounded-lg bg-amber-50/50",
    custom: "border rounded-xl shadow-sm",
  };

  const chipStyles: Record<string, string> = {
    basic: "bg-zinc-100 text-zinc-700 border-zinc-200",
    modern: "bg-zinc-800 text-zinc-300 border-zinc-700",
    warm: "bg-amber-100 text-amber-800 border-amber-200",
    elegant: "bg-slate-100 text-slate-700 border-slate-200",
    vibrant: "bg-purple-100 text-purple-700 border-purple-200",
    minimalist: "bg-neutral-100 text-neutral-700 border-neutral-300",
    rustic: "bg-stone-200 text-stone-800 border-stone-300",
    custom: "border",
  };

  const activeChipStyles: Record<string, string> = {
    basic: "bg-zinc-900 text-white border-zinc-900",
    modern: "bg-white text-zinc-900 border-white",
    warm: "bg-amber-800 text-white border-amber-800",
    elegant: "bg-slate-800 text-white border-slate-800",
    vibrant:
      "bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent",
    minimalist: "bg-neutral-900 text-white border-neutral-900",
    rustic: "bg-amber-800 text-white border-amber-800",
    custom: "border",
  };

  const soldOutBadge: Record<string, string> = {
    basic: "bg-zinc-200 text-zinc-500",
    modern: "bg-zinc-800 text-zinc-400",
    warm: "bg-amber-200 text-amber-700",
    elegant: "bg-slate-200 text-slate-500",
    vibrant: "bg-purple-200 text-purple-600",
    minimalist: "bg-neutral-200 text-neutral-500",
    rustic: "bg-stone-300 text-stone-600",
    custom: "opacity-50",
  };

  const popularBadge: Record<string, string> = {
    basic: "bg-rose-100 text-rose-700",
    modern: "bg-rose-900 text-rose-200",
    warm: "bg-orange-100 text-orange-700",
    elegant: "bg-indigo-100 text-indigo-700",
    vibrant: "bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700",
    minimalist: "bg-neutral-900 text-white",
    rustic: "bg-orange-200 text-orange-800",
    custom: "font-semibold",
  };

  const t = settings.template;
  const fontClass = settings.fontFamily
    ? `font-${settings.fontFamily.toLowerCase().replace(" ", "-")}`
    : "";
  const layoutIsGrid = settings.layoutStyle === "grid";

  const hexToRgba = (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const getCustomChipStyle = (isActive: boolean): React.CSSProperties => {
    if (t !== "custom") return {};
    const fg = settings.primaryColor || "#000000";
    const bg = settings.accentColor || "#ffffff";
    
    if (isActive) {
      return {
        backgroundColor: fg,
        color: bg,
        borderColor: fg,
      };
    }
    return {
      backgroundColor: hexToRgba(fg, 0.08),
      color: fg,
      borderColor: hexToRgba(fg, 0.2),
    };
  };

  const getCustomCardStyle = (): React.CSSProperties => {
    if (t !== "custom") return {};
    const fg = settings.primaryColor || "#000000";
    return {
      borderColor: hexToRgba(fg, 0.15),
      backgroundColor: hexToRgba(fg, 0.02),
    };
  };

  const handleItemClick = (item: MenuItem) => {
    setSelectedItem(item);
    if (venueId && !isPreview) {
      fetch("/api/track-item-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ venueId, itemId: item.id }),
      }).catch((err) => console.error("Failed to track item click:", err));
    }
  };

  const handleItemKeyDown = (e: React.KeyboardEvent, item: MenuItem) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleItemClick(item);
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (venueId && categoryId !== "all" && !isPreview) {
      fetch("/api/track-category-view", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ venueId, categoryId }),
      }).catch((err) => console.error("Failed to track category view:", err));
    }
  };

  const pageTemplate = currentPage?.pageTemplate;
  const PageTemplate = pageTemplate
    ? getMenuTemplate(pageTemplate)
    : null;

  const CustomTemplate = !PageTemplate && settings.templateFormat
    ? getMenuTemplate(settings.templateFormat)
    : null;

  const TemplateToRender = PageTemplate || CustomTemplate;

  if (TemplateToRender) {
    return (
      <Suspense fallback={null}>
        <Toaster />
        <TemplateToRender
          items={items}
          categories={categories}
          settings={settings}
          pages={pages}
          activePage={activePage}
          onPageChange={(pageId) => {
            setActivePage(pageId);
            setActiveCategory("all");
          }}
          onItemClick={handleItemClick}
          selectedItem={selectedItem}
          onCloseModal={() => setSelectedItem(null)}
          ItemDetailModal={ItemDetailModal}
          pageTemplateAssets={currentPage?.templateAssets}
        />
      </Suspense>
    );
  }

  return (
    <>
      <Toaster />
      <div
        className={`min-h-screen ${templateStyles[t]} ${fontClass}`}
        style={{
          fontFamily: settings.fontFamily || "Inter",
          ...pageTheme,
        }}
      >
      <header
        className="sticky top-0 z-30 border-b px-4 py-6 text-center backdrop-blur-md"
        style={t === "custom" ? { 
          borderBottomColor: hexToRgba(settings.primaryColor || "#000000", 0.15),
          backgroundColor: hexToRgba(settings.accentColor || "#ffffff", 0.8),
        } : {}}
        role="banner"
      >
        <h1 className="text-2xl font-bold tracking-tight">{settings.name}</h1>
        {settings.tagline && (
          <p className="mt-1 text-sm opacity-70">{settings.tagline}</p>
        )}
      </header>

      {pages.length > 1 && currentPage && (
        <>
          {canGoPrevious && (
            <button
              onClick={goToPreviousPage}
              className={`fixed left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full transition-all shadow-lg backdrop-blur-sm ${
                t === "modern"
                  ? "bg-zinc-800/90 text-zinc-100 hover:bg-zinc-700"
                  : t === "custom"
                  ? ""
                  : "bg-white/90 text-zinc-900 hover:bg-white"
              }`}
              style={t === "custom" ? {
                backgroundColor: `${settings.primaryColor}e6`,
                color: settings.accentColor,
              } : {}}
              aria-label="Previous page"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          
          {canGoNext && (
            <button
              onClick={goToNextPage}
              className={`fixed right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full transition-all shadow-lg backdrop-blur-sm ${
                t === "modern"
                  ? "bg-zinc-800/90 text-zinc-100 hover:bg-zinc-700"
                  : t === "custom"
                  ? ""
                  : "bg-white/90 text-zinc-900 hover:bg-white"
              }`}
              style={t === "custom" ? {
                backgroundColor: `${settings.primaryColor}e6`,
                color: settings.accentColor,
              } : {}}
              aria-label="Next page"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </>
      )}

      <nav className="mx-auto max-w-xl px-4 py-4" aria-label="Menu categories">
        <div className="flex gap-2 overflow-x-auto pb-2" role="tablist">
          <button
            onClick={() => handleCategoryClick("all")}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition focus:outline-none focus:ring-1 focus:ring-current/30 ${activeCategory === "all" ? activeChipStyles[t] : chipStyles[t]}`}
            style={getCustomChipStyle(activeCategory === "all")}
            role="tab"
            aria-selected={activeCategory === "all"}
            aria-controls="menu-items"
          >
            All
          </button>
          {pageCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => handleCategoryClick(c.id)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition focus:outline-none focus:ring-1 focus:ring-current/30 ${activeCategory === c.id ? activeChipStyles[t] : chipStyles[t]}`}
              style={getCustomChipStyle(activeCategory === c.id)}
              role="tab"
              aria-selected={activeCategory === c.id}
              aria-controls="menu-items"
            >
              {c.name}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-xl px-4 pb-12" id="menu-items" role="main">
        {pageCategories.map((cat) => {
          const catItems = grouped[cat.id];
          if (!catItems || catItems.length === 0) return null;
          return (
            <section
              key={cat.id}
              className="mb-8"
              aria-labelledby={`category-${cat.id}`}
            >
              <h2
                id={`category-${cat.id}`}
                className="mb-3 text-lg font-semibold"
              >
                {cat.name}
              </h2>
              <div
                className={
                  layoutIsGrid
                    ? "grid grid-cols-2 gap-3"
                    : "flex flex-col gap-3"
                }
                role="list"
              >
                {catItems.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 p-3 ${cardStyles[t]} ${item.soldOut ? "opacity-60" : ""} cursor-pointer transition hover:shadow-md focus:outline-none focus:ring-1 focus:ring-current/20`}
                    style={getCustomCardStyle()}
                    onClick={() => handleItemClick(item)}
                    onKeyDown={(e) => handleItemKeyDown(e, item)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View details for ${item.name}, ${settings.currency}${item.price.toFixed(2)}${item.soldOut ? ", sold out" : ""}${item.popular ? ", popular item" : ""}`}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={`${item.name} photo`}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                        loading="lazy"
                        width="80"
                        height="80"
                      />
                    ) : settings.logoUrl ? (
                      <img
                        src={settings.logoUrl}
                        alt={`${settings.name} logo`}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                        loading="lazy"
                        width="80"
                        height="80"
                      />
                    ) : (
                      <div
                        className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-lg ${t === "modern" ? "bg-zinc-800" : t === "custom" ? "" : "bg-zinc-100"}`}
                        style={t === "custom" ? { backgroundColor: hexToRgba(settings.primaryColor || "#000000", 0.1) } : {}}
                        aria-hidden="true"
                      >
                        <span className="text-xs opacity-40">No image</span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <span className="font-semibold">{item.name}</span>
                        <span className="font-medium">
                          {settings.currency}
                          {item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm opacity-70">
                        {item.description}
                      </p>
                      <div className="mt-2 flex gap-2">
                        {item.soldOut && (
                          <span
                            className={`rounded-md px-2 py-0.5 text-xs font-medium ${soldOutBadge[t]}`}
                            style={t === "custom" ? {
                              backgroundColor: hexToRgba(settings.primaryColor || "#000000", 0.1),
                              color: settings.primaryColor,
                            } : {}}
                            role="status"
                            aria-label="Sold out"
                          >
                            Sold Out
                          </span>
                        )}
                        {item.popular && !item.soldOut && (
                          <span
                            className={`rounded-md px-2 py-0.5 text-xs font-medium ${popularBadge[t]}`}
                            style={t === "custom" ? {
                              backgroundColor: hexToRgba(settings.primaryColor || "#000000", 0.15),
                              color: settings.primaryColor,
                              fontWeight: 600,
                            } : {}}
                            role="status"
                            aria-label="Popular item"
                          >
                            Popular
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <footer 
        className="py-6 text-center border-t"
        style={t === "custom" ? { 
          borderTopColor: hexToRgba(settings.primaryColor || "#000000", 0.15),
        } : {}}
      >
        <p className="text-xs opacity-60">
          Powered by{" "}
          <a 
            href="https://gomenu.ph" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-semibold hover:opacity-80 transition"
            style={t === "custom" ? { color: settings.primaryColor } : {}}
          >
            GoMenu
          </a>
        </p>
      </footer>

      {selectedItem && settings && (
        <Suspense fallback={null}>
          <ItemDetailModal
            item={selectedItem}
            currency={settings.currency}
            onClose={() => setSelectedItem(null)}
          />
        </Suspense>
      )}
      </div>
    </>
  );
}
