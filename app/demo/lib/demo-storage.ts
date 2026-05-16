"use client";

import {
  DemoVenue,
  DemoCategory,
  DemoMenuItem,
  INITIAL_DEMO_VENUE,
  INITIAL_DEMO_CATEGORIES,
  INITIAL_DEMO_ITEMS,
} from "./demo-data";

const STORAGE_KEYS = {
  VENUE: "demo_venue",
  CATEGORIES: "demo_categories",
  ITEMS: "demo_items",
};

export class DemoStorage {
  static initializeDemo() {
    if (typeof window === "undefined") return;

    if (!localStorage.getItem(STORAGE_KEYS.VENUE)) {
      localStorage.setItem(STORAGE_KEYS.VENUE, JSON.stringify(INITIAL_DEMO_VENUE));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_DEMO_CATEGORIES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ITEMS)) {
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(INITIAL_DEMO_ITEMS));
    }
  }

  static resetDemo() {
    if (typeof window === "undefined") return;
    
    localStorage.setItem(STORAGE_KEYS.VENUE, JSON.stringify(INITIAL_DEMO_VENUE));
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_DEMO_CATEGORIES));
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(INITIAL_DEMO_ITEMS));
  }

  static getVenue(): DemoVenue {
    if (typeof window === "undefined") return INITIAL_DEMO_VENUE;
    
    const stored = localStorage.getItem(STORAGE_KEYS.VENUE);
    return stored ? JSON.parse(stored) : INITIAL_DEMO_VENUE;
  }

  static updateVenue(venue: Partial<DemoVenue>) {
    if (typeof window === "undefined") return;
    
    const current = this.getVenue();
    const updated = { ...current, ...venue };
    localStorage.setItem(STORAGE_KEYS.VENUE, JSON.stringify(updated));
  }

  static getCategories(): DemoCategory[] {
    if (typeof window === "undefined") return INITIAL_DEMO_CATEGORIES;
    
    const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return stored ? JSON.parse(stored) : INITIAL_DEMO_CATEGORIES;
  }

  static updateCategories(categories: DemoCategory[]) {
    if (typeof window === "undefined") return;
    
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }

  static addCategory(category: DemoCategory) {
    if (typeof window === "undefined") return;
    
    const categories = this.getCategories();
    categories.push(category);
    this.updateCategories(categories);
  }

  static deleteCategory(categoryId: string) {
    if (typeof window === "undefined") return;
    
    const categories = this.getCategories().filter((c) => c.id !== categoryId);
    this.updateCategories(categories);
    
    const items = this.getItems().filter((i) => i.categoryId !== categoryId);
    this.updateItems(items);
  }

  static getItems(): DemoMenuItem[] {
    if (typeof window === "undefined") return INITIAL_DEMO_ITEMS;
    
    const stored = localStorage.getItem(STORAGE_KEYS.ITEMS);
    return stored ? JSON.parse(stored) : INITIAL_DEMO_ITEMS;
  }

  static updateItems(items: DemoMenuItem[]) {
    if (typeof window === "undefined") return;
    
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
  }

  static addItem(item: DemoMenuItem) {
    if (typeof window === "undefined") return;
    
    const items = this.getItems();
    items.push(item);
    this.updateItems(items);
  }

  static updateItem(itemId: string, updates: Partial<DemoMenuItem>) {
    if (typeof window === "undefined") return;
    
    const items = this.getItems();
    const index = items.findIndex((i) => i.id === itemId);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates };
      this.updateItems(items);
    }
  }

  static deleteItem(itemId: string) {
    if (typeof window === "undefined") return;
    
    const items = this.getItems().filter((i) => i.id !== itemId);
    this.updateItems(items);
  }
}
