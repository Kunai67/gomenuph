import { createClient } from './supabase/client';
import { MenuItem, Category, CafeSettings, Analytics } from './types';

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
      .select('name, tagline')
      .eq('id', venueId)
      .single();

    const { data: settings } = await supabase
      .from('venue_settings')
      .select('template, currency, theme, primary_color, accent_color, font_family, layout_style')
      .eq('venue_id', venueId)
      .single();

    if (!venue || !settings) return null;

    return {
      name: venue.name,
      tagline: venue.tagline || '',
      template: settings.template as any,
      currency: settings.currency,
      theme: settings.theme as 'light' | 'dark' | 'system',
      primaryColor: settings.primary_color || undefined,
      accentColor: settings.accent_color || undefined,
      fontFamily: settings.font_family as any || undefined,
      layoutStyle: settings.layout_style as any || undefined,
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

  async getAnalytics(venueId: string): Promise<Analytics> {
    const supabase = createClient();
    const today = new Date().toISOString().split('T')[0];
    
    const { data } = await supabase
      .from('analytics')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', today)
      .single();

    if (!data) {
      return { menuViews: 0, itemClicks: {} };
    }

    return {
      menuViews: data.menu_views,
      itemClicks: data.item_clicks as Record<string, number>,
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

    if (existing) {
      await supabase
        .from('analytics')
        .update({
          menu_views: analytics.menuViews,
          item_clicks: analytics.itemClicks,
        })
        .eq('id', existing.id);
    } else {
      await supabase.from('analytics').insert({
        venue_id: venueId,
        menu_views: analytics.menuViews,
        item_clicks: analytics.itemClicks,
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
        tagline: 'Artisan coffee & fresh bites',
      })
      .select()
      .single();

    if (venueError) throw venueError;

    await supabase.from('venue_settings').insert({
      venue_id: venue.id,
      template: 'basic',
      currency: '$',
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

    const newId = crypto.randomUUID();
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

    const newId = crypto.randomUUID();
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
        id: crypto.randomUUID(),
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
};
