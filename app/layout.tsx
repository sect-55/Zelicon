import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Zelicon — 3D Icons',
  description: '20 brand logos. Carved in 3D. Free forever.',
  openGraph: {
    title: 'Zelicon — 3D Icons',
    description: '20 brand logos. Carved in 3D. Free.',
    type: 'website',
    url: 'https://zelicon.com',
  },
  twitter: { card: 'summary_large_image', creator: '@Zelicon' },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  other: { 'theme-color': '#050505' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        {/* DNS prefetch */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        {/* Preconnect for fonts — cuts ~100ms RTT */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Geist — preloaded, display=swap so text shows instantly */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
        />
        {/* Critical CSS inline — prevents FOUC on background color */}
        <style dangerouslySetInnerHTML={{ __html: `
          html,body{background:#050505;color:#F0F0F0;margin:0;padding:0;}
          *{box-sizing:border-box;}
        `}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
