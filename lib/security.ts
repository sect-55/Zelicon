import crypto from 'crypto';

const SECRET = process.env.DOWNLOAD_SECRET ?? 'dev-secret-change-in-prod';
const TTL = parseInt(process.env.DOWNLOAD_TOKEN_TTL ?? '3600', 10) * 1000;

// ── Signed download tokens ──────────────────────────────────────────────────
// Format: base64url(payload:hmac)
// Payload: iconId|userId|expires
export function createDownloadToken(iconId: string, userId: string): string {
  const expires = Date.now() + TTL;
  const payload = `${iconId}|${userId}|${expires}`;
  const sig = crypto
    .createHmac('sha256', SECRET)
    .update(payload)
    .digest('base64url');
  return Buffer.from(`${payload}:${sig}`).toString('base64url');
}

export function verifyDownloadToken(
  token: string
): { iconId: string; userId: string; valid: boolean } {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8');
    const lastColon = decoded.lastIndexOf(':');
    const payload = decoded.slice(0, lastColon);
    const sig = decoded.slice(lastColon + 1);

    const expectedSig = crypto
      .createHmac('sha256', SECRET)
      .update(payload)
      .digest('base64url');

    // Constant-time comparison
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length) return { iconId: '', userId: '', valid: false };
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return { iconId: '', userId: '', valid: false };

    const [iconId, userId, expiresStr] = payload.split('|');
    if (Date.now() > parseInt(expiresStr, 10)) return { iconId, userId, valid: false };

    return { iconId, userId, valid: true };
  } catch {
    return { iconId: '', userId: '', valid: false };
  }
}

// ── In-memory rate limiter (use Redis/Upstash in prod) ─────────────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  maxRequests = 10,
  windowMs = 60_000
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.resetAt) {
    const resetAt = now + windowMs;
    rateLimitMap.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: maxRequests - 1, resetAt };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { allowed: true, remaining: maxRequests - entry.count, resetAt: entry.resetAt };
}

// ── Security headers ────────────────────────────────────────────────────────
export const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://api.twitter.com https://x.com",
      
    ].join('; '),
  },
];

// ── Input sanitization ──────────────────────────────────────────────────────
export function isValidXPostUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return (
      (u.hostname === 'twitter.com' || u.hostname === 'x.com') &&
      /^\/[a-zA-Z0-9_]+\/status\/\d+/.test(u.pathname)
    );
  } catch {
    return false;
  }
}

export function sanitizeString(str: string, maxLen = 500): string {
  return str.replace(/[<>"'&]/g, '').slice(0, maxLen).trim();
}

// ── IP extraction ───────────────────────────────────────────────────────────
export function getClientIp(req: Request): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  );
}
