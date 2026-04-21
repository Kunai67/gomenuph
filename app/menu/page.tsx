'use client';

import { useEffect, useMemo, useState } from 'react';
import { store } from '../lib/store';
import { MenuItem, Category, CafeSettings } from '../lib/types';
import ImageModal from '../components/ImageModal';

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<CafeSettings | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [modalImage, setModalImage] = useState<string | null>(null);

  useEffect(() => {
    store.init();
    setItems(store.getItems());
    setCategories(store.getCategories());
    setSettings(store.getSettings());
    store.incrementMenuViews();
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((i) => i.categoryId === activeCategory);
  }, [items, activeCategory]);

  const grouped = useMemo(() => {
    const map: Record<string, MenuItem[]> = {};
    filteredItems.forEach((item) => {
      if (!map[item.categoryId]) map[item.categoryId] = [];
      map[item.categoryId].push(item);
    });
    return map;
  }, [filteredItems]);

  if (!settings) return null;

  const templateStyles: Record<string, string> = {
    basic: 'bg-white text-zinc-900',
    modern: 'bg-zinc-950 text-zinc-100',
    warm: 'bg-amber-50 text-amber-950',
  };

  const cardStyles: Record<string, string> = {
    basic: 'border border-zinc-200 rounded-xl bg-white',
    modern: 'border border-zinc-800 rounded-xl bg-zinc-900',
    warm: 'border border-amber-200 rounded-xl bg-white',
  };

  const chipStyles: Record<string, string> = {
    basic: 'bg-zinc-100 text-zinc-700 border-zinc-200',
    modern: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    warm: 'bg-amber-100 text-amber-800 border-amber-200',
  };

  const activeChipStyles: Record<string, string> = {
    basic: 'bg-zinc-900 text-white border-zinc-900',
    modern: 'bg-white text-zinc-900 border-white',
    warm: 'bg-amber-800 text-white border-amber-800',
  };

  const soldOutBadge: Record<string, string> = {
    basic: 'bg-zinc-200 text-zinc-500',
    modern: 'bg-zinc-800 text-zinc-400',
    warm: 'bg-amber-200 text-amber-700',
  };

  const popularBadge: Record<string, string> = {
    basic: 'bg-rose-100 text-rose-700',
    modern: 'bg-rose-900 text-rose-200',
    warm: 'bg-orange-100 text-orange-700',
  };

  const t = settings.template;

  return (
    <div className={`min-h-screen ${templateStyles[t]} font-sans`}>
      <header className="sticky top-0 z-30 border-b px-4 py-6 text-center backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-tight">{settings.name}</h1>
        <p className="mt-1 text-sm opacity-70">{settings.tagline}</p>
      </header>

      <div className="mx-auto max-w-xl px-4 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${activeCategory === 'all' ? activeChipStyles[t] : chipStyles[t]}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${activeCategory === c.id ? activeChipStyles[t] : chipStyles[t]}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-xl px-4 pb-12">
        {categories.map((cat) => {
          const catItems = grouped[cat.id];
          if (!catItems || catItems.length === 0) return null;
          return (
            <section key={cat.id} className="mb-8">
              <h2 className="mb-3 text-lg font-semibold">{cat.name}</h2>
              <div className="flex flex-col gap-3">
                {catItems.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 p-3 ${cardStyles[t]} ${item.soldOut ? 'opacity-60' : ''}`}
                    onClick={() => {
                      if (item.image) {
                        store.incrementItemClick(item.id);
                        setModalImage(item.image);
                      }
                    }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-lg ${t === 'modern' ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
                        <span className="text-xs opacity-40">No image</span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <span className="font-semibold">{item.name}</span>
                        <span className="font-medium">
                          {settings.currency}{item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm opacity-70">{item.description}</p>
                      <div className="mt-2 flex gap-2">
                        {item.soldOut && (
                          <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${soldOutBadge[t]}`}>
                            Sold Out
                          </span>
                        )}
                        {item.popular && !item.soldOut && (
                          <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${popularBadge[t]}`}>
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

      {modalImage && (
        <ImageModal
          src={modalImage}
          alt="Item"
          onClose={() => setModalImage(null)}
        />
      )}
    </div>
  );
}
