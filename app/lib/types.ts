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

export interface Venue {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  tagline: string | null;
  type: string | null;
  location: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}
