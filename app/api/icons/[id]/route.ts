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
  const rl = checkRateLimit(`icon-path:${ip}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Rate limited' }, { status: 429 });
  }

  const { id } = await params;
  const entry = BRAND[id];
  if (!entry) {
    return NextResponse.json({ error: 'Icon not found' }, { status: 404 });
  }

  // Check for paid access token (Bearer token in Authorization header)
  const auth = req.headers.get('authorization');
  const token = auth?.replace('Bearer ', '').trim();

  // In production: verify token against DB
  // For MVP: any non-empty token = paid access (replace with real DB check)
  const isPaid = Boolean(token && token.length > 8);

  return NextResponse.json(
    {
      id,
      title: entry.title,
      hex: entry.hex,
      path: entry.path,
      watermark: !isPaid,
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=86400',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
      },
    }
  );
}
