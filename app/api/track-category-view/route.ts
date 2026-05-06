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

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const today = new Date().toISOString().split('T')[0];

    // Use atomic RPC function to increment category view count
    const { error } = await supabase.rpc('increment_category_views', {
      p_venue_id: venueId,
      p_category_id: categoryId,
      p_date: today,
      p_amount: 1
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking category view:', error);
    return NextResponse.json(
      { error: 'Failed to track category view' },
      { status: 500 }
    );
  }
}
