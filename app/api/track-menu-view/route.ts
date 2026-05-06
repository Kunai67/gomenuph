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

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const today = new Date().toISOString().split('T')[0];
    const hour = new Date().getHours();

    // Use atomic operations with upsert for all tables
    const operations = [];

    // 1. Track device ID (upsert)
    operations.push(
      supabase
        .from('analytics_device_ids')
        .upsert({
          venue_id: venueId,
          device_id: deviceId,
          first_seen: today,
          last_seen: today,
        }, {
          onConflict: 'venue_id,device_id',
          ignoreDuplicates: false
        })
        .then(result => {
          if (result.error) throw result.error;
          return result;
        })
    );

    // 2. Increment menu views atomically using RPC or direct increment
    operations.push(
      supabase.rpc('increment_analytics_counter', {
        p_venue_id: venueId,
        p_date: today,
        p_column: 'menu_views',
        p_amount: 1
      }).then(result => {
        // If RPC doesn't exist, fall back to upsert
        if (result.error?.code === '42883') {
          return supabase
            .from('analytics')
            .select('menu_views')
            .eq('venue_id', venueId)
            .eq('date', today)
            .single()
            .then(({ data, error }) => {
              const currentViews = data?.menu_views || 0;
              return supabase
                .from('analytics')
                .upsert({
                  venue_id: venueId,
                  date: today,
                  menu_views: currentViews + 1,
                  unique_visitors: 0,
                  mobile_views: 0,
                  desktop_views: 0,
                  tablet_views: 0,
                }, {
                  onConflict: 'venue_id,date'
                });
            });
        }
        return result;
      })
    );

    // 3. Increment device type counter atomically
    const deviceColumn = `${deviceType}_views`;
    operations.push(
      supabase.rpc('increment_analytics_counter', {
        p_venue_id: venueId,
        p_date: today,
        p_column: deviceColumn,
        p_amount: 1
      }).then(result => {
        if (result.error?.code === '42883') {
          return supabase
            .from('analytics')
            .select(deviceColumn)
            .eq('venue_id', venueId)
            .eq('date', today)
            .single()
            .then(({ data }) => {
              const currentCount = (data as any)?.[deviceColumn] || 0;
              return supabase
                .from('analytics')
                .upsert({
                  venue_id: venueId,
                  date: today,
                  [deviceColumn]: currentCount + 1,
                  menu_views: 0,
                  unique_visitors: 0,
                  mobile_views: deviceType === 'mobile' ? 1 : 0,
                  desktop_views: deviceType === 'desktop' ? 1 : 0,
                  tablet_views: deviceType === 'tablet' ? 1 : 0,
                }, {
                  onConflict: 'venue_id,date'
                });
            });
        }
        return result;
      })
    );

    // 4. Track hourly view atomically
    operations.push(
      supabase.rpc('increment_hourly_views', {
        p_venue_id: venueId,
        p_date: today,
        p_hour: hour,
        p_amount: 1
      })
    );

    await Promise.all(operations);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking menu view:', error);
    return NextResponse.json(
      { error: 'Failed to track menu view' },
      { status: 500 }
    );
  }
}
