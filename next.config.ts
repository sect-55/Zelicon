import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Security headers
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-DNS-Prefetch-Control', value: 'on' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' https://fonts.gstatic.com",
            "img-src 'self' data: blob: https:",
            "connect-src 'self' https://api.twitter.com https://x.com https://zelicon.com https://threejs.org",
            "worker-src 'self' blob:",
          ].join('; '),
        },
      ],
    }];
  },

  // Turbopack (Next.js 16 default) — handles chunk splitting automatically
  turbopack: {},

  images: { formats: ['image/avif', 'image/webp'] },
  compress: true,
  poweredByHeader: false,

  // Turbopack (Next 16 default) handles tree-shaking automatically
  // These hints help: don't transpile three.js (already ESM)
  transpilePackages: [],
};

export default nextConfig;
