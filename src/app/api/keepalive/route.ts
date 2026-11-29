import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Daily ping so the free database project is not paused for inactivity.
export async function GET() {
  const { count, error } = await supabase
    .from('articles')
    .select('slug', { count: 'exact', head: true })
    .eq('status', 'published');
  if (error) return NextResponse.json({ ok: false }, { status: 500 });
  return NextResponse.json({ ok: true, published: count });
}
