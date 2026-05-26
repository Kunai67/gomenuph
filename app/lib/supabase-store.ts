import { v4 as uuidv4 } from 'uuid';
import { createClient } from './supabase/client';
import { MenuItem, Category, CafeSettings, Analytics, AnalyticsDateRange, AnalyticsHourly, MenuPage } from './types';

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
      pageId: c.page_id || undefined,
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
          .update({ 
            name: cat.name, 
            display_order: i,
            page_id: cat.pageId || null
          })
          .eq('id', cat.id);
      } else {
        await supabase.from('categories').insert({
          id: cat.id,
          venue_id: venueId,
          name: cat.name,
          display_order: i,
          page_id: cat.pageId || null,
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
      const [analyticsData, itemClicksData, categoryViewsData, deviceIdsData] = await Promise.all([
        supabase
          .from('analytics')
          .select('*')
          .eq('venue_id', venueId)
          .gte('date', startDate)
          .lte('date', endDate),
        supabase
          .from('analytics_item_clicks')
          .select('item_id, clicks')
          .eq('venue_id', venueId)
          .gte('date', startDate)
          .lte('date', endDate),
        supabase
          .from('analytics_category_views')
          .select('category_id, views')
          .eq('venue_id', venueId)
          .gte('date', startDate)
          .lte('date', endDate),
        supabase
          .from('analytics_device_ids')
          .select('device_id')
          .eq('venue_id', venueId)
          .gte('last_seen', startDate)
          .lte('first_seen', endDate)
      ]);

      const aggregated: Analytics = {
        menuViews: 0,
        itemClicks: {},
        uniqueVisitors: 0,
        categoryViews: {},
        deviceBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        deviceIds: []
      };

      if (analyticsData.data) {
        for (const row of analyticsData.data) {
          aggregated.menuViews += row.menu_views || 0;
          aggregated.deviceBreakdown!.mobile += row.mobile_views || 0;
          aggregated.deviceBreakdown!.desktop += row.desktop_views || 0;
          aggregated.deviceBreakdown!.tablet += row.tablet_views || 0;
        }
      }

      if (itemClicksData.data) {
        for (const row of itemClicksData.data) {
          aggregated.itemClicks[row.item_id] = (aggregated.itemClicks[row.item_id] || 0) + row.clicks;
        }
      }

      if (categoryViewsData.data) {
        for (const row of categoryViewsData.data) {
          aggregated.categoryViews![row.category_id] = (aggregated.categoryViews![row.category_id] || 0) + row.views;
        }
      }

      if (deviceIdsData.data) {
        const uniqueDevices = new Set(deviceIdsData.data.map(d => d.device_id));
        aggregated.uniqueVisitors = uniqueDevices.size;
        aggregated.deviceIds = Array.from(uniqueDevices);
      }

      return aggregated;
    }
    
    const [analyticsData, itemClicksData, categoryViewsData, deviceIdsData] = await Promise.all([
      supabase
        .from('analytics')
        .select('*')
        .eq('venue_id', venueId)
        .eq('date', today)
        .single(),
      supabase
        .from('analytics_item_clicks')
        .select('item_id, clicks')
        .eq('venue_id', venueId)
        .eq('date', today),
      supabase
        .from('analytics_category_views')
        .select('category_id, views')
        .eq('venue_id', venueId)
        .eq('date', today),
      supabase
        .from('analytics_device_ids')
        .select('device_id')
        .eq('venue_id', venueId)
        .eq('last_seen', today)
    ]);

    const result: Analytics = {
      menuViews: analyticsData.data?.menu_views || 0,
      itemClicks: {},
      uniqueVisitors: 0,
      categoryViews: {},
      deviceBreakdown: {
        mobile: analyticsData.data?.mobile_views || 0,
        desktop: analyticsData.data?.desktop_views || 0,
        tablet: analyticsData.data?.tablet_views || 0
      },
      deviceIds: []
    };

    if (itemClicksData.data) {
      for (const row of itemClicksData.data) {
        result.itemClicks[row.item_id] = row.clicks;
      }
    }

    if (categoryViewsData.data) {
      for (const row of categoryViewsData.data) {
        result.categoryViews![row.category_id] = row.views;
      }
    }

    if (deviceIdsData.data) {
      result.uniqueVisitors = deviceIdsData.data.length;
      result.deviceIds = deviceIdsData.data.map(d => d.device_id);
    }

    return result;
  },


  async getAnalyticsDateRange(venueId: string, startDate: string, endDate: string): Promise<AnalyticsDateRange[]> {
    const supabase = createClient();
    
    const [analyticsData, itemClicksData] = await Promise.all([
      supabase
        .from('analytics')
        .select('date, menu_views')
        .eq('venue_id', venueId)
        .gte('date', startDate)
        .lte('date', endDate)
        .order('date', { ascending: true }),
      supabase
        .from('analytics_item_clicks')
        .select('date, clicks')
        .eq('venue_id', venueId)
        .gte('date', startDate)
        .lte('date', endDate)
    ]);

    if (!analyticsData.data) return [];

    const dateMap = new Map<string, AnalyticsDateRange>();

    for (const row of analyticsData.data) {
      dateMap.set(row.date, {
        date: row.date,
        menuViews: row.menu_views,
        uniqueVisitors: 0,
        itemClicks: 0
      });
    }

    if (itemClicksData.data) {
      for (const row of itemClicksData.data) {
        const existing = dateMap.get(row.date);
        if (existing) {
          existing.itemClicks += row.clicks;
        }
      }
    }

    const { data: deviceData } = await supabase.rpc('get_unique_visitors_by_date_range', {
      p_venue_id: venueId,
      p_start_date: startDate,
      p_end_date: endDate
    });

    if (deviceData) {
      for (const row of deviceData as any[]) {
        const existing = dateMap.get(row.date);
        if (existing) {
          existing.uniqueVisitors = row.count;
        }
      }
    }

    return Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date));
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
      accent_color: '#ffffff',
      font_family: 'Inter',
      layout_style: 'list',
    });

    const { data: defaultPage } = await supabase.from('menu_pages').insert({
      venue_id: venue.id,
      name: 'Main Menu',
      display_order: 0,
    }).select().single();

    const defaultCategories = [
      { name: 'Coffee', display_order: 0 },
      { name: 'Tea', display_order: 1 },
      { name: 'Pastries', display_order: 2 },
      { name: 'Sandwiches', display_order: 3 },
    ];

    await supabase.from('categories').insert(
      defaultCategories.map((cat) => ({
        venue_id: venue.id,
        page_id: defaultPage?.id || null,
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

  async getMenuPages(venueId: string): Promise<MenuPage[]> {
    const supabase = createClient();
    const { data } = await supabase
      .from('menu_pages')
      .select('*')
      .eq('venue_id', venueId)
      .order('display_order', { ascending: true });

    return (data || []).map((p) => ({
      id: p.id,
      venueId: p.venue_id,
      name: p.name,
      displayOrder: p.display_order,
      useCustomTheme: p.use_custom_theme || false,
      foregroundColor: p.foreground_color || undefined,
      backgroundColor: p.background_color || undefined,
      pageTemplate: p.page_template || undefined,
      templateAssets: p.template_assets || undefined,
      createdAt: p.created_at,
      updatedAt: p.updated_at,
    }));
  },

  async saveMenuPages(venueId: string, pages: MenuPage[]) {
    const supabase = createClient();
    
    const { data: existing } = await supabase
      .from('menu_pages')
      .select('id')
      .eq('venue_id', venueId);

    const existingIds = new Set((existing || []).map((p) => p.id));
    const newIds = new Set(pages.map((p) => p.id));

    const toDelete = [...existingIds].filter((id) => !newIds.has(id));
    if (toDelete.length > 0) {
      await supabase.from('menu_pages').delete().in('id', toDelete);
    }

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      const dbPage = {
        venue_id: venueId,
        name: page.name,
        display_order: i,
        use_custom_theme: page.useCustomTheme || false,
        foreground_color: page.foregroundColor || null,
        background_color: page.backgroundColor || null,
        page_template: page.pageTemplate || null,
        template_assets: page.templateAssets || null,
      };

      if (existingIds.has(page.id)) {
        await supabase
          .from('menu_pages')
          .update(dbPage)
          .eq('id', page.id);
      } else {
        await supabase.from('menu_pages').insert({
          id: page.id,
          ...dbPage,
        });
      }
    }
  },

  async createMenuPage(venueId: string, name: string): Promise<string> {
    const supabase = createClient();
    const { data: pages } = await supabase
      .from('menu_pages')
      .select('display_order')
      .eq('venue_id', venueId)
      .order('display_order', { ascending: false })
      .limit(1);

    const nextOrder = pages && pages.length > 0 ? pages[0].display_order + 1 : 0;
    const newId = uuidv4();

    await supabase.from('menu_pages').insert({
      id: newId,
      venue_id: venueId,
      name,
      display_order: nextOrder,
    });

    return newId;
  },

  async deleteMenuPage(venueId: string, pageId: string) {
    const supabase = createClient();
    await supabase
      .from('menu_pages')
      .delete()
      .eq('id', pageId)
      .eq('venue_id', venueId);
  },

  async updateMenuPage(pageId: string, updates: Partial<MenuPage>) {
    const supabase = createClient();
    const dbUpdates: any = {};
    
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.displayOrder !== undefined) dbUpdates.display_order = updates.displayOrder;
    if (updates.useCustomTheme !== undefined) dbUpdates.use_custom_theme = updates.useCustomTheme;
    if (updates.foregroundColor !== undefined) dbUpdates.foreground_color = updates.foregroundColor;
    if (updates.backgroundColor !== undefined) dbUpdates.background_color = updates.backgroundColor;
    if (updates.pageTemplate !== undefined) dbUpdates.page_template = updates.pageTemplate;
    if (updates.templateAssets !== undefined) dbUpdates.template_assets = updates.templateAssets;

    await supabase
      .from('menu_pages')
      .update(dbUpdates)
      .eq('id', pageId);
  },

  async bulkImportItems(venueId: string, items: MenuItem[], newCategories: Category[]) {
    const supabase = createClient();
    
    if (newCategories.length > 0) {
      const { data: existingCategories } = await supabase
        .from('categories')
        .select('display_order')
        .eq('venue_id', venueId)
        .order('display_order', { ascending: false })
        .limit(1);

      const startOrder = existingCategories && existingCategories.length > 0 
        ? existingCategories[0].display_order + 1 
        : 0;

      const categoriesToInsert = newCategories.map((cat, index) => ({
        id: cat.id,
        venue_id: venueId,
        name: cat.name,
        display_order: startOrder + index,
        page_id: cat.pageId || null,
      }));

      await supabase.from('categories').insert(categoriesToInsert);
    }

    if (items.length > 0) {
      const { data: existingItems } = await supabase
        .from('menu_items')
        .select('display_order')
        .eq('venue_id', venueId)
        .order('display_order', { ascending: false })
        .limit(1);

      const startOrder = existingItems && existingItems.length > 0 
        ? existingItems[0].display_order + 1 
        : 0;

      const itemsToInsert = items.map((item, index) => ({
        id: item.id,
        venue_id: venueId,
        category_id: item.categoryId || null,
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image || null,
        image_path: item.imagePath || null,
        sold_out: item.soldOut,
        popular: item.popular || false,
        display_order: startOrder + index,
      }));

      await supabase.from('menu_items').insert(itemsToInsert);
    }
  },

};
