import { NextRequest, NextResponse } from 'next/server';
import { verifyDownloadToken, checkRateLimit, getClientIp } from '@/lib/security';
import { ICONS } from '@/lib/icons-data';

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`download:${ip}`, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  }

  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  const iconId = searchParams.get('icon');
  const format = searchParams.get('format') ?? 'svg';

  if (!token || !iconId) {
    return NextResponse.json({ error: 'Missing token or icon' }, { status: 400 });
  }

  if (!['svg', 'png'].includes(format)) {
    return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  }

  const { valid, iconId: tokenIconId } = verifyDownloadToken(token);
  if (!valid || tokenIconId !== iconId) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }

  const icon = ICONS.find((i) => i.id === iconId);
  if (!icon) {
    return NextResponse.json({ error: 'Icon not found' }, { status: 404 });
  }

  // In production: read from /public/icons/[iconId].[format]
  // For MVP we return a placeholder SVG
  const svg = generateSVG(icon.name, icon.color);
  const filename = `${icon.id}-zelicon.${format}`;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': format === 'svg' ? 'image/svg+xml' : 'image/png',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function generateSVG(name: string, color: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color}88;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect x="20" y="20" width="160" height="160" rx="36" fill="url(#grad)"/>
  <text x="100" y="115" font-family="system-ui,sans-serif" font-size="24"
    font-weight="600" text-anchor="middle" fill="white">${name}</text>
  <text x="100" y="180" font-family="system-ui,sans-serif" font-size="10"
    text-anchor="middle" fill="${color}" opacity="0.6">zelicon.com</text>
</svg>`;
}
