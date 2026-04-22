-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create venues table
CREATE TABLE venues (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  type TEXT,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create categories table
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create menu_items table
CREATE TABLE menu_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image TEXT,
  sold_out BOOLEAN DEFAULT FALSE,
  popular BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create venue_settings table
CREATE TABLE venue_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE UNIQUE NOT NULL,
  template TEXT DEFAULT 'basic',
  currency TEXT DEFAULT '$',
  theme TEXT DEFAULT 'light',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create analytics table
CREATE TABLE analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  menu_views INTEGER DEFAULT 0,
  item_clicks JSONB DEFAULT '{}',
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(venue_id, date)
);

-- Create indexes for better query performance
CREATE INDEX idx_venues_owner_id ON venues(owner_id);
CREATE INDEX idx_venues_slug ON venues(slug);
CREATE INDEX idx_categories_venue_id ON categories(venue_id);
CREATE INDEX idx_menu_items_venue_id ON menu_items(venue_id);
CREATE INDEX idx_menu_items_category_id ON menu_items(category_id);
CREATE INDEX idx_analytics_venue_id ON analytics(venue_id);
CREATE INDEX idx_analytics_date ON analytics(date);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE venue_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- RLS Policies for venues
CREATE POLICY "Users can view their own venues"
  ON venues FOR SELECT
  USING (auth.uid() = owner_id);

CREATE POLICY "Anyone can view venues by slug (public menus)"
  ON venues FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own venues"
  ON venues FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own venues"
  ON venues FOR UPDATE
  USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own venues"
  ON venues FOR DELETE
  USING (auth.uid() = owner_id);

-- RLS Policies for categories
CREATE POLICY "Users can view categories of their venues"
  ON categories FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = categories.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view categories (public menus)"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Users can create categories for their venues"
  ON categories FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = categories.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update categories of their venues"
  ON categories FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = categories.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete categories of their venues"
  ON categories FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = categories.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

-- RLS Policies for menu_items
CREATE POLICY "Users can view menu items of their venues"
  ON menu_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_items.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view menu items (public menus)"
  ON menu_items FOR SELECT
  USING (true);

CREATE POLICY "Users can create menu items for their venues"
  ON menu_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_items.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update menu items of their venues"
  ON menu_items FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_items.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete menu items of their venues"
  ON menu_items FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = menu_items.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

-- RLS Policies for venue_settings
CREATE POLICY "Users can view settings of their venues"
  ON venue_settings FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = venue_settings.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view venue settings (public menus)"
  ON venue_settings FOR SELECT
  USING (true);

CREATE POLICY "Users can create settings for their venues"
  ON venue_settings FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = venue_settings.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update settings of their venues"
  ON venue_settings FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = venue_settings.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

-- RLS Policies for analytics
CREATE POLICY "Users can view analytics of their venues"
  ON analytics FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM venues
      WHERE venues.id = analytics.venue_id
      AND venues.owner_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert analytics (for tracking)"
  ON analytics FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update analytics (for tracking)"
  ON analytics FOR UPDATE
  USING (true);

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_venues_updated_at BEFORE UPDATE ON venues
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menu_items_updated_at BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_venue_settings_updated_at BEFORE UPDATE ON venue_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_analytics_updated_at BEFORE UPDATE ON analytics
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
