import { v4 as uuidv4 } from 'uuid';
import { createClient } from './supabase/client';
import { MenuItem, Category, CafeSettings, Analytics, AnalyticsDateRange, AnalyticsHourly, QRScanSummary } from './types';

export interface Database {
  public: {
    Tables: {
      venues: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          slug: string;
          tagline: string | null;
          type: string | null;
          location: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['venues']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['venues']['Insert']>;
      };
      categories: {
        Row: {
          id: string;
          venue_id: string;
          name: string;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['categories']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['categories']['Insert']>;
      };
      menu_items: {
        Row: {
          id: string;
          venue_id: string;
          category_id: string | null;
          name: string;
          description: string | null;
          price: number;
          image: string | null;
          image_path: string | null;
          sold_out: boolean;
          popular: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['menu_items']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['menu_items']['Insert']>;
      };
      venue_settings: {
        Row: {
          id: string;
          venue_id: string;
          template: string;
          currency: string;
          theme: string;
          primary_color: string | null;
          accent_color: string | null;
          font_family: string | null;
          layout_style: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['venue_settings']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['venue_settings']['Insert']>;
      };
      analytics: {
        Row: {
          id: string;
          venue_id: string;
          menu_views: number;
          item_clicks: Record<string, number>;
          date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['analytics']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['analytics']['Insert']>;
      };
    };
  };
}

export const supabaseStore = {
  async getSettings(venueId: string): Promise<CafeSettings | null> {
    const supabase = createClient();
    const { data: venue } = await supabase
      .from('venues')
      .select('name, tagline, logo_url')
      .eq('id', venueId)
      .single();

    const { data: settings } = await supabase
      .from('venue_settings')
      .select('template, template_format, currency, theme, primary_color, accent_color, font_family, layout_style')
      .eq('venue_id', venueId)
      .single();

    if (!venue || !settings) return null;

    return {
      name: venue.name,
      tagline: venue.tagline || '',
      template: settings.template as any,
      templateFormat: settings.template_format as any || undefined,
      currency: settings.currency,
      theme: settings.theme as 'light' | 'dark' | 'system',
      primaryColor: settings.primary_color || undefined,
      accentColor: settings.accent_color || undefined,
      fontFamily: settings.font_family as any || undefined,
      layoutStyle: settings.layout_style as any || undefined,
      logoUrl: venue.logo_url || null,
    };
  },

  async saveSettings(venueId: string, s: CafeSettings) {
    const supabase = createClient();
    
    await supabase
      .from('venues')
      .update({ name: s.name, tagline: s.tagline })
      .eq('id', venueId);

    await supabase
      .from('venue_settings')
      .update({ 
        template: s.template, 
        template_format: s.templateFormat || null,
        currency: s.currency, 
        theme: s.theme,
        primary_color: s.primaryColor || null,
        accent_color: s.accentColor || null,
        font_family: s.fontFamily || null,
        layout_style: s.layoutStyle || null,
      })
      .eq('venue_id', venueId);
  },

  async getCategories(venueId: string): Promise<Category[]> {
    const supabase = createClient();
    const { data } = await supabase
      .from('categories')
      .select('*')
      .eq('venue_id', venueId)
      .order('display_order', { ascending: true });

    return (data || []).map((c) => ({
      id: c.id,
      name: c.name,
      displayOrder: c.display_order,
    }));
  },

  async saveCategories(venueId: string, categories: Category[]) {
    const supabase = createClient();
    
    const { data: existing } = await supabase
      .from('categories')
      .select('id')
      .eq('venue_id', venueId);

    const existingIds = new Set((existing || []).map((c) => c.id));
    const newIds = new Set(categories.map((c) => c.id));

    const toDelete = [...existingIds].filter((id) => !newIds.has(id));
    if (toDelete.length > 0) {
      await supabase.from('categories').delete().in('id', toDelete);
    }

    for (let i = 0; i < categories.length; i++) {
      const cat = categories[i];
      if (existingIds.has(cat.id)) {
        await supabase
          .from('categories')
          .update({ name: cat.name, display_order: i })
          .eq('id', cat.id);
      } else {
        await supabase.from('categories').insert({
          id: cat.id,
          venue_id: venueId,
          name: cat.name,
          display_order: i,
        });
      }
    }
  },

  async getItems(venueId: string): Promise<MenuItem[]> {
    const supabase = createClient();
    const { data } = await supabase
      .from('menu_items')
      .select('*')
      .eq('venue_id', venueId)
      .order('display_order', { ascending: true });

    return (data || []).map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description || '',
      price: Number(item.price),
      categoryId: item.category_id || '',
      image: item.image || '',
      imagePath: item.image_path || undefined,
      soldOut: item.sold_out,
      popular: item.popular || false,
      displayOrder: item.display_order,
    }));
  },

  async saveItems(venueId: string, items: MenuItem[]) {
    const supabase = createClient();
    
    const { data: existing } = await supabase
      .from('menu_items')
      .select('id')
      .eq('venue_id', venueId);

    const existingIds = new Set((existing || []).map((i) => i.id));
    const newIds = new Set(items.map((i) => i.id));

    const toDelete = [...existingIds].filter((id) => !newIds.has(id));
    if (toDelete.length > 0) {
      await supabase.from('menu_items').delete().in('id', toDelete);
    }

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const dbItem = {
        venue_id: venueId,
        category_id: item.categoryId || null,
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image || null,
        image_path: item.imagePath || null,
        sold_out: item.soldOut,
        popular: item.popular || false,
        display_order: i,
      };

      if (existingIds.has(item.id)) {
        await supabase
          .from('menu_items')
          .update(dbItem)
          .eq('id', item.id);
      } else {
        await supabase.from('menu_items').insert({
          id: item.id,
          ...dbItem,
        });
      }
    }
  },

  async getAnalytics(venueId: string, startDate?: string, endDate?: string): Promise<Analytics> {
    const supabase = createClient();
    const today = new Date().toISOString().split('T')[0];
    
    if (startDate && endDate) {
      const { data } = await supabase
        .from('analytics')
        .select('*')
        .eq('venue_id', venueId)
        .gte('date', startDate)
        .lte('date', endDate);

      if (!data || data.length === 0) {
        return { 
          menuViews: 0, 
          itemClicks: {},
          uniqueVisitors: 0,
          categoryViews: {},
          deviceBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
          deviceIds: []
        };
      }

      const aggregated: Analytics = {
        menuViews: 0,
        itemClicks: {},
        uniqueVisitors: 0,
        categoryViews: {},
        deviceBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        deviceIds: []
      };

      const allDeviceIds = new Set<string>();

      for (const row of data) {
        aggregated.menuViews += row.menu_views || 0;
        
        const itemClicks = row.item_clicks as Record<string, number> || {};
        for (const [itemId, count] of Object.entries(itemClicks)) {
          aggregated.itemClicks[itemId] = (aggregated.itemClicks[itemId] || 0) + count;
        }
        
        const categoryViews = row.category_views as Record<string, number> || {};
        for (const [catId, count] of Object.entries(categoryViews)) {
          aggregated.categoryViews![catId] = (aggregated.categoryViews![catId] || 0) + count;
        }
        
        const deviceBreakdown = row.device_breakdown as { mobile: number; desktop: number; tablet: number } || { mobile: 0, desktop: 0, tablet: 0 };
        aggregated.deviceBreakdown!.mobile += deviceBreakdown.mobile || 0;
        aggregated.deviceBreakdown!.desktop += deviceBreakdown.desktop || 0;
        aggregated.deviceBreakdown!.tablet += deviceBreakdown.tablet || 0;
        
        const deviceIds = row.device_ids as string[] || [];
        deviceIds.forEach(id => allDeviceIds.add(id));
      }

      aggregated.uniqueVisitors = allDeviceIds.size;
      aggregated.deviceIds = Array.from(allDeviceIds);

      return aggregated;
    }
    
    const { data } = await supabase
      .from('analytics')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', today)
      .single();

    if (!data) {
      return { 
        menuViews: 0, 
        itemClicks: {},
        uniqueVisitors: 0,
        categoryViews: {},
        deviceBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        deviceIds: []
      };
    }

    return {
      menuViews: data.menu_views,
      itemClicks: data.item_clicks as Record<string, number>,
      uniqueVisitors: data.unique_visitors || 0,
      categoryViews: (data.category_views as Record<string, number>) || {},
      deviceBreakdown: (data.device_breakdown as { mobile: number; desktop: number; tablet: number }) || { mobile: 0, desktop: 0, tablet: 0 },
      deviceIds: data.device_ids || []
    };
  },

  async saveAnalytics(venueId: string, analytics: Analytics) {
    const supabase = createClient();
    const today = new Date().toISOString().split('T')[0];

    const { data: existing } = await supabase
      .from('analytics')
      .select('id')
      .eq('venue_id', venueId)
      .eq('date', today)
      .single();

    const updateData = {
      menu_views: analytics.menuViews,
      item_clicks: analytics.itemClicks,
      unique_visitors: analytics.uniqueVisitors || 0,
      category_views: analytics.categoryViews || {},
      device_breakdown: analytics.deviceBreakdown || { mobile: 0, desktop: 0, tablet: 0 },
      device_ids: analytics.deviceIds || []
    };

    if (existing) {
      await supabase
        .from('analytics')
        .update(updateData)
        .eq('id', existing.id);
    } else {
      await supabase.from('analytics').insert({
        venue_id: venueId,
        ...updateData,
        date: today,
      });
    }
  },

  async incrementMenuViews(venueId: string) {
    const analytics = await this.getAnalytics(venueId);
    analytics.menuViews += 1;
    await this.saveAnalytics(venueId, analytics);
  },

  async incrementItemClick(venueId: string, itemId: string) {
    const analytics = await this.getAnalytics(venueId);
    analytics.itemClicks[itemId] = (analytics.itemClicks[itemId] || 0) + 1;
    await this.saveAnalytics(venueId, analytics);
  },

  async trackMenuView(venueId: string, deviceId: string, deviceType: 'mobile' | 'desktop' | 'tablet', categoryId?: string) {
    const analytics = await this.getAnalytics(venueId);
    analytics.menuViews += 1;
    
    if (!analytics.deviceIds!.includes(deviceId)) {
      analytics.deviceIds!.push(deviceId);
      analytics.uniqueVisitors = analytics.deviceIds!.length;
    }
    
    if (analytics.deviceBreakdown) {
      analytics.deviceBreakdown[deviceType] += 1;
    }
    
    if (categoryId && analytics.categoryViews) {
      analytics.categoryViews[categoryId] = (analytics.categoryViews[categoryId] || 0) + 1;
    }
    
    await this.saveAnalytics(venueId, analytics);
    await this.trackHourlyView(venueId);
  },

  async trackCategoryView(venueId: string, categoryId: string) {
    const analytics = await this.getAnalytics(venueId);
    
    if (analytics.categoryViews) {
      analytics.categoryViews[categoryId] = (analytics.categoryViews[categoryId] || 0) + 1;
    }
    
    await this.saveAnalytics(venueId, analytics);
  },

  async trackHourlyView(venueId: string) {
    const supabase = createClient();
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const hour = now.getHours();

    const { data: existing } = await supabase
      .from('analytics_hourly')
      .select('id, views')
      .eq('venue_id', venueId)
      .eq('date', today)
      .eq('hour', hour)
      .single();

    if (existing) {
      await supabase
        .from('analytics_hourly')
        .update({ views: existing.views + 1 })
        .eq('id', existing.id);
    } else {
      await supabase.from('analytics_hourly').insert({
        venue_id: venueId,
        date: today,
        hour,
        views: 1,
      });
    }
  },

  async getAnalyticsDateRange(venueId: string, startDate: string, endDate: string): Promise<AnalyticsDateRange[]> {
    const supabase = createClient();
    
    const { data } = await supabase
      .from('analytics')
      .select('date, menu_views, unique_visitors, item_clicks')
      .eq('venue_id', venueId)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: true });

    if (!data) return [];

    return data.map(row => ({
      date: row.date,
      menuViews: row.menu_views,
      uniqueVisitors: row.unique_visitors || 0,
      itemClicks: Object.values(row.item_clicks as Record<string, number>).reduce((a, b) => a + b, 0)
    }));
  },

  async getHourlyAnalytics(venueId: string, date: string): Promise<AnalyticsHourly[]> {
    const supabase = createClient();
    
    const { data } = await supabase
      .from('analytics_hourly')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', date)
      .order('hour', { ascending: true });

    if (!data) return [];

    return data.map(row => ({
      venueId: row.venue_id,
      date: row.date,
      hour: row.hour,
      views: row.views
    }));
  },

  async getCurrentVenueId(): Promise<string | null> {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return null;

    const { data: venues } = await supabase
      .from('venues')
      .select('id')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1);

    return venues && venues.length > 0 ? venues[0].id : null;
  },

  async getAllVenues(): Promise<Array<{ id: string; name: string; slug: string; tagline: string | null; created_at: string }>> {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return [];

    const { data: venues } = await supabase
      .from('venues')
      .select('id, name, slug, tagline, created_at')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false });

    return venues || [];
  },

  async getVenueSlug(venueId: string): Promise<string | null> {
    const supabase = createClient();
    const { data } = await supabase
      .from('venues')
      .select('slug')
      .eq('id', venueId)
      .single();

    return data?.slug || null;
  },

  async getVenueBySlug(slug: string): Promise<string | null> {
    const supabase = createClient();
    const { data } = await supabase
      .from('venues')
      .select('id')
      .eq('slug', slug)
      .single();

    return data?.id || null;
  },

  async getVenueById(venueId: string) {
    const supabase = createClient();
    const { data } = await supabase
      .from('venues')
      .select('*')
      .eq('id', venueId)
      .single();

    return data;
  },

  async createVenue(name: string, slug: string) {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Not authenticated');

    const { data: venue, error: venueError } = await supabase
      .from('venues')
      .insert({
        owner_id: user.id,
        name,
        slug,
        tagline: null,
      })
      .select()
      .single();

    if (venueError) throw venueError;

    await supabase.from('venue_settings').insert({
      venue_id: venue.id,
      template: 'basic',
      currency: '₱',
      theme: 'light',
      primary_color: '#000000',
      accent_color: '#ef4444',
      font_family: 'Inter',
      layout_style: 'list',
    });

    const defaultCategories = [
      { name: 'Coffee', display_order: 0 },
      { name: 'Tea', display_order: 1 },
      { name: 'Pastries', display_order: 2 },
      { name: 'Sandwiches', display_order: 3 },
    ];

    await supabase.from('categories').insert(
      defaultCategories.map((cat) => ({
        venue_id: venue.id,
        ...cat,
      }))
    );

    return venue.id;
  },

  async bulkDeleteItems(venueId: string, itemIds: string[]) {
    const supabase = createClient();
    await supabase
      .from('menu_items')
      .delete()
      .in('id', itemIds)
      .eq('venue_id', venueId);
  },

  async bulkUpdateItems(venueId: string, itemIds: string[], updates: Partial<MenuItem>) {
    const supabase = createClient();
    const dbUpdates: any = {};
    
    if (updates.categoryId !== undefined) dbUpdates.category_id = updates.categoryId;
    if (updates.soldOut !== undefined) dbUpdates.sold_out = updates.soldOut;
    if (updates.popular !== undefined) dbUpdates.popular = updates.popular;
    
    for (const id of itemIds) {
      await supabase
        .from('menu_items')
        .update(dbUpdates)
        .eq('id', id)
        .eq('venue_id', venueId);
    }
  },

  async duplicateItem(venueId: string, itemId: string): Promise<string> {
    const supabase = createClient();
    const { data: item } = await supabase
      .from('menu_items')
      .select('*')
      .eq('id', itemId)
      .eq('venue_id', venueId)
      .single();

    if (!item) throw new Error('Item not found');

    const newId = uuidv4();
    await supabase.from('menu_items').insert({
      id: newId,
      venue_id: venueId,
      category_id: item.category_id,
      name: `${item.name} (Copy)`,
      description: item.description,
      price: item.price,
      image: item.image,
      image_path: item.image_path,
      sold_out: item.sold_out,
      popular: item.popular,
      display_order: item.display_order + 1,
    });

    return newId;
  },

  async duplicateCategory(venueId: string, categoryId: string): Promise<string> {
    const supabase = createClient();
    const { data: category } = await supabase
      .from('categories')
      .select('*')
      .eq('id', categoryId)
      .eq('venue_id', venueId)
      .single();

    if (!category) throw new Error('Category not found');

    const newId = uuidv4();
    await supabase.from('categories').insert({
      id: newId,
      venue_id: venueId,
      name: `${category.name} (Copy)`,
      display_order: category.display_order + 1,
    });

    const { data: items } = await supabase
      .from('menu_items')
      .select('*')
      .eq('category_id', categoryId)
      .eq('venue_id', venueId);

    if (items && items.length > 0) {
      const newItems = items.map((item) => ({
        id: uuidv4(),
        venue_id: venueId,
        category_id: newId,
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image,
        image_path: item.image_path,
        sold_out: item.sold_out,
        popular: item.popular,
        display_order: item.display_order,
      }));

      await supabase.from('menu_items').insert(newItems);
    }

    return newId;
  },

  async trackQRScan(venueId: string, deviceId: string, visitorIp: string, deviceType: 'mobile' | 'desktop' | 'tablet', userAgent: string, referrer: string | null = null) {
    const supabase = createClient();
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const hour = now.getHours();

    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const { data: recentScan } = await supabase
      .from('qr_scan_analytics')
      .select('id')
      .eq('venue_id', venueId)
      .eq('device_id', deviceId)
      .gte('scan_date', yesterdayStr)
      .limit(1)
      .maybeSingle();

    const isUniqueVisitor = !recentScan;

    await supabase.from('qr_scan_analytics').insert({
      venue_id: venueId,
      scan_date: today,
      scan_hour: hour,
      visitor_ip: visitorIp,
      device_id: deviceId,
      is_unique_visitor: isUniqueVisitor,
      user_agent: userAgent,
      device_type: deviceType,
      referrer: referrer,
    });

    await this.updateQRScanSummary(venueId, today, hour, deviceType, isUniqueVisitor);
  },

  async updateQRScanSummary(venueId: string, date: string, hour: number, deviceType: 'mobile' | 'desktop' | 'tablet', isUniqueVisitor: boolean) {
    const supabase = createClient();

    const { data: existing } = await supabase
      .from('qr_scan_summary')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', date)
      .single();

    if (existing) {
      const hourlyBreakdown = existing.hourly_breakdown || {};
      hourlyBreakdown[hour] = (hourlyBreakdown[hour] || 0) + 1;

      const deviceKey = `${deviceType}_scans`;
      const updates: any = {
        total_scans: existing.total_scans + 1,
        hourly_breakdown: hourlyBreakdown,
        [deviceKey]: (existing as any)[deviceKey] + 1,
      };

      if (isUniqueVisitor) {
        updates.unique_visitors = existing.unique_visitors + 1;
      }

      await supabase
        .from('qr_scan_summary')
        .update(updates)
        .eq('id', existing.id);
    } else {
      const hourlyBreakdown: Record<string, number> = { [hour]: 1 };
      await supabase.from('qr_scan_summary').insert({
        venue_id: venueId,
        date: date,
        total_scans: 1,
        unique_visitors: isUniqueVisitor ? 1 : 0,
        mobile_scans: deviceType === 'mobile' ? 1 : 0,
        desktop_scans: deviceType === 'desktop' ? 1 : 0,
        tablet_scans: deviceType === 'tablet' ? 1 : 0,
        hourly_breakdown: hourlyBreakdown,
      });
    }
  },

  async getQRScanSummary(venueId: string, startDate: string, endDate: string): Promise<QRScanSummary[]> {
    const supabase = createClient();
    
    const { data } = await supabase
      .from('qr_scan_summary')
      .select('*')
      .eq('venue_id', venueId)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: true });

    return (data || []).map((row) => ({
      id: row.id,
      venue_id: row.venue_id,
      date: row.date,
      total_scans: row.total_scans,
      unique_visitors: row.unique_visitors,
      mobile_scans: row.mobile_scans,
      desktop_scans: row.desktop_scans,
      tablet_scans: row.tablet_scans,
      hourly_breakdown: row.hourly_breakdown || {},
      created_at: row.created_at,
      updated_at: row.updated_at,
    }));
  },

  async getQRScanHourlyBreakdown(venueId: string, date: string): Promise<Record<string, number>> {
    const supabase = createClient();
    
    const { data } = await supabase
      .from('qr_scan_summary')
      .select('hourly_breakdown')
      .eq('venue_id', venueId)
      .eq('date', date)
      .single();

    return data?.hourly_breakdown || {};
  },
};
