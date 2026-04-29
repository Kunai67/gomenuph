import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function POST(request: NextRequest) {
  try {
    const { venueId, deviceId, deviceType } = await request.json();
    
    if (!venueId || !deviceId || !deviceType) {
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

    let deviceIds: string[] = [];
    let menuViews = 1;
    let deviceBreakdown = { mobile: 0, desktop: 0, tablet: 0 };

    if (existing) {
      deviceIds = (existing.device_ids as string[]) || [];
      menuViews = (existing.menu_views || 0) + 1;
      deviceBreakdown = (existing.device_breakdown as any) || { mobile: 0, desktop: 0, tablet: 0 };
    }

    // Add device ID if it's unique
    if (!deviceIds.includes(deviceId)) {
      deviceIds.push(deviceId);
    }

    // Increment device type counter
    deviceBreakdown[deviceType] = (deviceBreakdown[deviceType] || 0) + 1;

    const updateData = {
      venue_id: venueId,
      date: today,
      menu_views: menuViews,
      unique_visitors: deviceIds.length,
      device_ids: deviceIds,
      device_breakdown: deviceBreakdown,
      item_clicks: existing?.item_clicks || {},
      category_views: existing?.category_views || {},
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

    // Track hourly view
    const hour = new Date().getHours();
    const { data: hourlyData } = await supabase
      .from('analytics_hourly')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', today)
      .eq('hour', hour)
      .single();

    if (hourlyData) {
      await supabase
        .from('analytics_hourly')
        .update({ views: (hourlyData.views || 0) + 1 })
        .eq('id', hourlyData.id);
    } else {
      await supabase
        .from('analytics_hourly')
        .insert({
          venue_id: venueId,
          date: today,
          hour,
          views: 1,
        });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking menu view:', error);
    return NextResponse.json(
      { error: 'Failed to track menu view' },
      { status: 500 }
    );
  }
}
