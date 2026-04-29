import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple in-edge rate limiter using request headers
// In production: swap this for Upstash Redis rate limiting
const RATE_LIMIT_WINDOW = 60_000; // 1 min
const RATE_LIMIT_MAX = 60; // requests per window per IP

// Edge-compatible in-memory map (resets on cold start — use Upstash in prod)
const ipCounts = new Map<string, { count: number; reset: number }>();

function getRateLimit(ip: string): { allowed: boolean } {
  const now = Date.now();
  const entry = ipCounts.get(ip);
  if (!entry || now > entry.reset) {
    ipCounts.set(ip, { count: 1, reset: now + RATE_LIMIT_WINDOW });
    return { allowed: true };
  }
  if (entry.count >= RATE_LIMIT_MAX) return { allowed: false };
  entry.count++;
  return { allowed: true };
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect API routes
  if (!pathname.startsWith('/api/')) return NextResponse.next();

  // Get real IP
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    request.headers.get('x-real-ip') ??
    '0.0.0.0';

  // Rate limit
  const { allowed } = getRateLimit(ip);
  if (!allowed) {
    return new NextResponse(JSON.stringify({ error: 'Too many requests' }), {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
        'Retry-After': '60',
      },
    });
  }

  // Block obviously bad user agents
  const ua = request.headers.get('user-agent') ?? '';
  const badAgents = ['curl/', 'python-requests', 'Go-http-client', 'scrapy'];
  if (badAgents.some((b) => ua.toLowerCase().includes(b.toLowerCase()))) {
    // Log and continue — don't hard-block (legitimate curl from devs)
    // In prod: add to suspicious log
  }

  // CSRF protection on mutating API calls
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method)) {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    if (origin && appUrl && !origin.startsWith(appUrl)) {
      // Allow localhost in dev
      const isDev = process.env.NODE_ENV === 'development';
      const isLocalhost = origin?.includes('localhost') || origin?.includes('127.0.0.1');

      if (!isDev || !isLocalhost) {
        if (host && !origin.includes(host)) {
          return new NextResponse(JSON.stringify({ error: 'Forbidden' }), {
            status: 403,
            headers: { 'Content-Type': 'application/json' },
          });
        }
      }
    }
  }

  // Add security headers to API responses
  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Cache-Control', 'no-store');

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
