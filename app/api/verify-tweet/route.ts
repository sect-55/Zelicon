import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp, isValidXPostUrl, sanitizeString } from '@/lib/security';

// X API v2 — verify a tweet contains our handle and product name
async function verifyXPost(postUrl: string): Promise<boolean> {
  try {
    const u = new URL(postUrl);
    const parts = u.pathname.split('/');
    const tweetId = parts[parts.length - 1];

    if (!tweetId || !/^\d+$/.test(tweetId)) return false;

    const bearer = process.env.X_BEARER_TOKEN;
    if (!bearer) {
      // Dev mode: accept any valid URL
      return true;
    }

    const res = await fetch(
      `https://api.twitter.com/2/tweets/${tweetId}?tweet.fields=text,author_id`,
      {
        headers: { Authorization: `Bearer ${bearer}` },
      }
    );

    if (!res.ok) return false;
    const data = await res.json();
    const text: string = data?.data?.text ?? '';

    const handle = (process.env.X_HANDLE ?? 'Zelicon').toLowerCase();
    const textLower = text.toLowerCase();

    // Must mention our handle AND contain product keyword
    return (
      (textLower.includes(`@${handle}`) || textLower.includes(`#zelicon`)) &&
      (textLower.includes('zelicon') || textLower.includes('4d icons'))
    );
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`verify:${ip}`, 3, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many verification attempts. Wait a minute.' },
      { status: 429 }
    );
  }

  let body: { postUrl?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const rawUrl = sanitizeString(body.postUrl ?? '');
  if (!rawUrl || !isValidXPostUrl(rawUrl)) {
    return NextResponse.json(
      { error: 'Invalid X post URL. Must be a real twitter.com or x.com post URL.' },
      { status: 400 }
    );
  }

  const valid = await verifyXPost(rawUrl);
  if (!valid) {
    return NextResponse.json(
      {
        error:
          'Could not verify your post. Make sure it mentions @Zelicon and is public.',
      },
      { status: 422 }
    );
  }

  // Return unlock scheduled at 45 min from now
  const unlockAt = Date.now() + 45 * 60 * 1000;
  return NextResponse.json({ ok: true, unlockAt });
}
