export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image?: string;
  imagePath?: string;
  soldOut: boolean;
  popular?: boolean;
  displayOrder?: number;
  allergens?: string;
  nutritionalInfo?: string;
}

export interface Category {
  id: string;
  name: string;
  displayOrder?: number;
  pageId?: string;
}

export interface MenuPage {
  id: string;
  venueId: string;
  name: string;
  displayOrder: number;
  useCustomTheme?: boolean;
  foregroundColor?: string;
  backgroundColor?: string;
  pageTemplate?: string;
  templateAssets?: TemplateAsset[];
  createdAt?: string;
  updatedAt?: string;
}

export interface TemplateAsset {
  slot: string;
  url?: string;
  assetId?: string;
}

export interface PageAsset {
  id: string;
  venueId: string;
  name: string;
  url: string;
  storagePath: string;
  fileSize?: number;
  mimeType?: string;
  createdAt: string;
  updatedAt: string;
}

export type TemplateType = 'basic' | 'modern' | 'warm' | 'elegant' | 'vibrant' | 'minimalist' | 'rustic' | 'custom';
export type TemplateFormat = 'default' | 'template1' | 'template2' | 'template3' | 'template4' | 'template5';
export type FontFamily = 'Inter' | 'Playfair Display' | 'Roboto' | 'Lora' | 'Montserrat' | 'Open Sans' | 'Raleway' | 'Poppins' | 'Merriweather' | 'Oswald';
export type LayoutStyle = 'list' | 'grid';

export interface CafeSettings {
  name: string;
  tagline: string;
  template: TemplateType;
  templateFormat?: TemplateFormat;
  currency: string;
  theme?: 'light' | 'dark' | 'system';
  primaryColor?: string;
  accentColor?: string;
  fontFamily?: FontFamily;
  layoutStyle?: LayoutStyle;
  logoUrl?: string | null;
}

export interface Analytics {
  menuViews: number;
  itemClicks: Record<string, number>;
  uniqueVisitors?: number;
  categoryViews?: Record<string, number>;
  deviceBreakdown?: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  deviceIds?: string[];
}

export interface AnalyticsHourly {
  venueId: string;
  date: string;
  hour: number;
  views: number;
}

export interface AnalyticsDateRange {
  date: string;
  menuViews: number;
  uniqueVisitors: number;
  itemClicks: number;
}

export interface Venue {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  tagline: string | null;
  type: string | null;
  location: string | null;
  logo_url: string | null;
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

