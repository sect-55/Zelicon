import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/security';
import brandData from '@/lib/brand-data.json';

type BrandEntry = { hex: string; path: string; title: string };
const BRAND = brandData as Record<string, BrandEntry>;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`iconpath:${ip}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Rate limited' }, { status: 429 });
  }

  const { id } = await params;
  const entry = BRAND[id];

  if (!entry) {
    return NextResponse.json({ error: 'Icon not found' }, { status: 404 });
  }

  return NextResponse.json(
    { id, hex: entry.hex, path: entry.path, title: entry.title },
    {
      headers: {
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        'Access-Control-Allow-Origin': '*', // allow npm component to fetch
      },
    }
  );
}
