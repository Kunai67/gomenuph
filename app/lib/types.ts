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
}

export type TemplateType = 'basic' | 'modern' | 'warm' | 'elegant' | 'vibrant' | 'minimalist' | 'rustic';
export type TemplateFormat = 'default' | 'template1' | 'template2' | 'template3' | 'template4' | 'template5';
export type FontFamily = 'Inter' | 'Playfair Display' | 'Roboto' | 'Lora' | 'Montserrat';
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
  sessionIds?: string[];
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

export interface QRScanAnalytics {
  id: string;
  venue_id: string;
  scan_date: string;
  scan_hour: number;
  visitor_ip: string;
  is_unique_visitor: boolean;
  user_agent: string;
  device_type: 'mobile' | 'desktop' | 'tablet';
  referrer: string | null;
  created_at: string;
}

export interface QRScanSummary {
  id: string;
  venue_id: string;
  date: string;
  total_scans: number;
  unique_visitors: number;
  mobile_scans: number;
  desktop_scans: number;
  tablet_scans: number;
  hourly_breakdown: Record<string, number>;
  created_at: string;
  updated_at: string;
}
