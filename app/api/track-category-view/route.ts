import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function POST(request: NextRequest) {
  try {
    const { venueId, categoryId } = await request.json();
    
    if (!venueId || !categoryId) {
      return NextResponse.json(
        { error: 'Missing required fields' }, 
        { status: 400 }
      );
    }

    // Use service role client to bypass RLS
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const today = new Date().toISOString().split('T')[0];

    // Get existing analytics for today
    const { data: existing } = await supabase
      .from('analytics')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', today)
      .single();

    let categoryViews: Record<string, number> = {};

    if (existing) {
      categoryViews = (existing.category_views as Record<string, number>) || {};
    }

    // Increment category view count
    categoryViews[categoryId] = (categoryViews[categoryId] || 0) + 1;

    const updateData = {
      venue_id: venueId,
      date: today,
      category_views: categoryViews,
      menu_views: existing?.menu_views || 0,
      unique_visitors: existing?.unique_visitors || 0,
      device_ids: existing?.device_ids || [],
      device_breakdown: existing?.device_breakdown || { mobile: 0, desktop: 0, tablet: 0 },
      item_clicks: existing?.item_clicks || {},
    };

    if (existing) {
      await supabase
        .from('analytics')
        .update(updateData)
        .eq('id', existing.id);
    } else {
      await supabase
        .from('analytics')
        .insert(updateData);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking category view:', error);
    return NextResponse.json(
      { error: 'Failed to track category view' },
      { status: 500 }
    );
  }
}
