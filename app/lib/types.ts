export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image?: string;
  soldOut: boolean;
  popular?: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface CafeSettings {
  name: string;
  tagline: string;
  template: 'basic' | 'modern' | 'warm';
  currency: string;
  theme?: 'light' | 'dark' | 'system';
}

export interface Analytics {
  menuViews: number;
  itemClicks: Record<string, number>;
}
