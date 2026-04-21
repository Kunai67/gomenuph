import { MenuItem, Category, CafeSettings, Analytics } from './types';

const STORAGE_KEYS = {
  items: 'rm3_items',
  categories: 'rm3_categories',
  settings: 'rm3_settings',
  analytics: 'rm3_analytics',
};

const defaultCategories: Category[] = [
  { id: 'c1', name: 'Coffee' },
  { id: 'c2', name: 'Tea' },
  { id: 'c3', name: 'Pastries' },
  { id: 'c4', name: 'Sandwiches' },
];

const defaultItems: MenuItem[] = [
  { id: '1', name: 'Espresso', description: 'Rich and bold single shot', price: 3.5, categoryId: 'c1', image: '', soldOut: false, popular: true },
  { id: '2', name: 'Cappuccino', description: 'Espresso with steamed milk foam', price: 4.5, categoryId: 'c1', image: '', soldOut: false },
  { id: '3', name: 'Latte', description: 'Smooth espresso with lots of steamed milk', price: 4.5, categoryId: 'c1', image: '', soldOut: false, popular: true },
  { id: '4', name: 'Green Tea', description: 'Japanese sencha', price: 3, categoryId: 'c2', image: '', soldOut: false },
  { id: '5', name: 'Earl Grey', description: 'Classic bergamot black tea', price: 3, categoryId: 'c2', image: '', soldOut: true },
  { id: '6', name: 'Croissant', description: 'Buttery flaky pastry', price: 3.5, categoryId: 'c3', image: '', soldOut: false, popular: true },
  { id: '7', name: 'Blueberry Muffin', description: 'Fresh baked with real berries', price: 4, categoryId: 'c3', image: '', soldOut: false },
  { id: '8', name: 'Ham & Cheese Toastie', description: 'Grilled sourdough with ham and cheddar', price: 7, categoryId: 'c4', image: '', soldOut: false },
];

const defaultSettings: CafeSettings = {
  name: 'The Roasted Bean',
  tagline: 'Artisan coffee & fresh bites',
  template: 'basic',
  currency: '$',
  theme: 'light',
};

const defaultAnalytics: Analytics = {
  menuViews: 1247,
  itemClicks: { '1': 89, '2': 156, '3': 210, '6': 134 },
};

function getFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setToStorage<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function initIfEmpty() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(STORAGE_KEYS.settings)) {
    setToStorage(STORAGE_KEYS.settings, defaultSettings);
    setToStorage(STORAGE_KEYS.categories, defaultCategories);
    setToStorage(STORAGE_KEYS.items, defaultItems);
    setToStorage(STORAGE_KEYS.analytics, defaultAnalytics);
  }
}

export const store = {
  init: initIfEmpty,

  getSettings(): CafeSettings {
    initIfEmpty();
    return getFromStorage(STORAGE_KEYS.settings, defaultSettings);
  },
  saveSettings(s: CafeSettings) {
    setToStorage(STORAGE_KEYS.settings, s);
  },

  getCategories(): Category[] {
    initIfEmpty();
    return getFromStorage(STORAGE_KEYS.categories, defaultCategories);
  },
  saveCategories(c: Category[]) {
    setToStorage(STORAGE_KEYS.categories, c);
  },

  getItems(): MenuItem[] {
    initIfEmpty();
    return getFromStorage(STORAGE_KEYS.items, defaultItems);
  },
  saveItems(i: MenuItem[]) {
    setToStorage(STORAGE_KEYS.items, i);
  },

  getAnalytics(): Analytics {
    initIfEmpty();
    return getFromStorage(STORAGE_KEYS.analytics, defaultAnalytics);
  },
  saveAnalytics(a: Analytics) {
    setToStorage(STORAGE_KEYS.analytics, a);
  },

  incrementMenuViews() {
    const a = this.getAnalytics();
    a.menuViews += 1;
    this.saveAnalytics(a);
  },
  incrementItemClick(itemId: string) {
    const a = this.getAnalytics();
    a.itemClicks[itemId] = (a.itemClicks[itemId] || 0) + 1;
    this.saveAnalytics(a);
  },
};
