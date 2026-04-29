import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/app/lib/supabase/client';

function hashIP(ip: string): string {
  const str = ip + 'gomenu-salt-server';
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(16, '0').substring(0, 16);
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIP) {
    return realIP;
  }
  
  return 'unknown';
}

function getDeviceType(userAgent: string): 'mobile' | 'desktop' | 'tablet' {
  const ua = userAgent.toLowerCase();
  
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  
  if (/mobile|iphone|ipod|android|blackberry|opera mini|opera mobi|skyfire|maemo|windows phone|palm|iemobile|symbian|symbianos|fennec/i.test(ua)) {
    return 'mobile';
  }
  
  return 'desktop';
}

export async function POST(request: NextRequest) {
  try {
    const { venueId, deviceId } = await request.json();

    console.log('Device ID:', deviceId);
    
    if (!venueId) {
      return NextResponse.json({ error: 'Venue ID is required' }, { status: 400 });
    }

    if (!deviceId) {
      return NextResponse.json({ error: 'Device ID is required' }, { status: 400 });
    }

    const clientIP = getClientIP(request);
    const userAgent = request.headers.get('user-agent') || 'unknown';
    const deviceType = getDeviceType(userAgent);
    const referrer = request.headers.get('referer');

    const supabase = createClient();
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const hour = now.getHours();

    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const hashedIP = hashIP(clientIP);
    
    const { data: recentScanResult } = await supabase
      .from('qr_scan_analytics')
      .select('id')
      .eq('venue_id', venueId)
      .eq('device_id', deviceId)
      .gte('scan_date', yesterdayStr)
      .limit(1)
      .maybeSingle();

    const isUniqueVisitor = !recentScanResult;

    const analyticsInsert = supabase.from('qr_scan_analytics').insert({
      venue_id: venueId,
      scan_date: today,
      scan_hour: hour,
      visitor_ip: hashedIP,
      device_id: deviceId,
      is_unique_visitor: isUniqueVisitor,
      user_agent: userAgent,
      device_type: deviceType,
      referrer: referrer,
    });

    updateSummaryAsync(supabase, venueId, today, hour, deviceType, isUniqueVisitor);

    await analyticsInsert;

    return NextResponse.json({ 
      success: true, 
      isUniqueVisitor,
      deviceType 
    });
  } catch (error) {
    console.error('Error tracking QR scan:', error);
    return NextResponse.json({ error: 'Failed to track scan' }, { status: 500 });
  }
}

async function updateSummaryAsync(
  supabase: any,
  venueId: string,
  today: string,
  hour: number,
  deviceType: 'mobile' | 'desktop' | 'tablet',
  isUniqueVisitor: boolean
) {
  try {
    const { data: existing } = await supabase
      .from('qr_scan_summary')
      .select('*')
      .eq('venue_id', venueId)
      .eq('date', today)
      .maybeSingle();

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
        date: today,
        total_scans: 1,
        unique_visitors: isUniqueVisitor ? 1 : 0,
        mobile_scans: deviceType === 'mobile' ? 1 : 0,
        desktop_scans: deviceType === 'desktop' ? 1 : 0,
        tablet_scans: deviceType === 'tablet' ? 1 : 0,
        hourly_breakdown: hourlyBreakdown,
      });
    }
  } catch (error) {
    console.error('Error updating QR scan summary:', error);
  }
}
