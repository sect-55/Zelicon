'use client';
import { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Navbar from '@/components/ui/Navbar';
import PaywallModal from '@/components/ui/PaywallModal';
import ImportModal from '@/components/ui/ImportModal';
import IconCard from '@/components/icons/IconCard';
import { ICONS } from '@/lib/icons-data';
const ThreePreloader = dynamic(() => import('@/components/icons/ThreePreloader'), { ssr: false });

/* ── Minimal copy button ─────────────────────────────────────────── */
function CopyBtn({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text).catch(() => {});
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      style={{
        background: done ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
        border: '1px solid var(--border-hi)', borderRadius: 6,
        color: done ? 'var(--text)' : 'var(--text-2)',
        fontSize: 11, fontWeight: 500, padding: '4px 12px',
        cursor: 'pointer', fontFamily: 'var(--font-mono)',
        transition: 'all 0.2s', flexShrink: 0,
      }}
    >
      {done ? '✓' : 'copy'}
    </button>
  );
}

/* ── Glass card helper ───────────────────────────────────────────── */
const glass = (extra?: React.CSSProperties): React.CSSProperties => ({
  background: 'rgba(255,255,255,0.03)',
  backdropFilter: 'blur(20px) saturate(160%)',
  WebkitBackdropFilter: 'blur(20px) saturate(160%)',
  border: '1px solid var(--border-hi)',
  borderRadius: 16,
  ...extra,
});

/* ── Install section ─────────────────────────────────────────────── */
function InstallSection() {
  const c1 = 'npm install zelicon three';
  const c2 = `import { Icon3D } from 'zelicon'\n\n<Icon3D name="react"      size={80} />\n<Icon3D name="github"     size={80} />\n<Icon3D name="typescript" size={80} />`;

  return (
    <section id="install" style={{ padding: '96px 48px', background: 'var(--bg-1)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 18, fontFamily: 'var(--font-mono)' }}>
          Developer experience
        </p>
        <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(34px,4.5vw,56px)', fontWeight: 600, lineHeight: 1.06, letterSpacing: '-1.5px', marginBottom: 16, color: 'var(--text)' }}>
          One command.<br />
          <span style={{ color: 'var(--text-2)', fontWeight: 400 }}>Works everywhere.</span>
        </h2>
        <p style={{ fontSize: 16, color: 'var(--text-2)', lineHeight: 1.75, marginBottom: 48, maxWidth: 440, fontWeight: 300 }}>
          React, Next.js, Remix, Vite. Auto-detects npm, yarn, pnpm, bun.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>01 — install</p>
            <div style={{ ...glass({ padding: '13px 16px' }), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text)' }}>{c1}</code>
              <CopyBtn text={c1} />
            </div>
          </div>
          <div>
            <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>02 — use it</p>
            <div style={glass({ padding: '16px 18px' })}>
              <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-2)', margin: 0, lineHeight: 1.85, overflowX: 'auto' }}>{c2}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Share section ───────────────────────────────────────────────── */
function ShareSection() {
  const tweet = `Just found Zelicon — the most beautiful 3D icon library I've ever seen.\n\nEvery brand logo. Carved in 3D. Pixel-perfect.\n\nhttps://zelicon.vercel.app/ #design #icons #devtools @sect_55`;
  return (
    <section style={{ padding: '96px 48px', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 18, fontFamily: 'var(--font-mono)' }}>
          Spread the word
        </p>
        <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(36px,5vw,58px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-1.8px', marginBottom: 18, color: 'var(--text)' }}>
          Tell someone<br />
          <span style={{ color: 'var(--text-2)', fontWeight: 400 }}>who gets it.</span>
        </h2>
        <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.75, marginBottom: 40, fontWeight: 300 }}>
          Zelicon is free. Always. It grows by word of mouth — not ads, not algorithms.
        </p>
        <div style={{ ...glass({ padding: '22px 24px', marginBottom: 24, textAlign: 'left' }) }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--bg-3)', border: '1px solid var(--border-hi)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>you</div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', margin: 0 }}>@yourhandle</p>
              <p style={{ fontSize: 11, color: 'var(--text-3)', margin: 0, fontWeight: 300 }}>just now</p>
            </div>
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.75, margin: 0, whiteSpace: 'pre-line', fontWeight: 300 }}>{tweet}</p>
        </div>
        <button
          onClick={() => window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(tweet)}`, '_blank', 'width=600,height=500')}
          style={{ background: 'var(--text)', color: 'var(--bg)', border: 'none', borderRadius: 100, padding: '15px 40px', fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '-0.01em', display: 'inline-flex', alignItems: 'center', gap: 10, transition: 'opacity 0.15s' }}
          onMouseEnter={e => { e.currentTarget.style.opacity = '0.82'; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          Share on X
        </button>
      </div>
    </section>
  );
}

/* ── Main page ───────────────────────────────────────────────────── */
function PageContent() {
  const social = ICONS.filter(i => i.category === 'social');
  const dev    = ICONS.filter(i => i.category === 'dev');

  return (
    <main style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <ThreePreloader />

      {/* ── HERO — no heavy deps, renders instantly ── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '120px 24px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Static radial glow — pure CSS, zero JS */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,255,255,0.025) 0%, transparent 100%)',
        }} />

        
        {/* Headline — plain Geist, instant */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.23,1,0.32,1] }}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(52px,9.5vw,116px)',
            fontWeight: 600, lineHeight: 0.95,
            letterSpacing: '-4px', marginBottom: 32,
            color: 'var(--text)',
          }}
        >
          The real logos.<br />
          <span style={{ color: 'var(--text-2)' }}>Carved in 3D.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.32 }}
          style={{ fontSize: 17, color: 'var(--text-2)', maxWidth: 420, lineHeight: 1.75, marginBottom: 52, fontWeight: 300, letterSpacing: '-0.01em' }}
        >
          Not approximations. Actual brand SVG paths — extruded, exact, and alive. Every icon free. Forever.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.46 }}
          style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a
            href="#icons"
            style={{ background: 'var(--text)', color: 'var(--bg)', borderRadius: 100, padding: '14px 36px', fontSize: 14, fontWeight: 500, textDecoration: 'none', fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', transition: 'opacity 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.82'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
          >
            Browse icons
          </a>
          <a
            href="#install"
            style={{ ...glass({ padding: '14px 36px' }), color: 'var(--text-2)', fontSize: 14, textDecoration: 'none', fontFamily: 'var(--font-mono)', transition: 'color 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-2)'; }}
          >
            npm install zelicon →
          </a>
        </motion.div>
      </section>

      {/* ── ICONS — skeleton → 3D when in view ── */}
      <section id="icons" style={{ padding: '80px 48px', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 16, textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
          Social platforms
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(162px,1fr))', gap: 10, maxWidth: 1120, margin: '0 auto 56px' }}>
          {social.map((icon, i) => <IconCard key={icon.id} icon={icon} index={i} />)}
        </div>

        <p style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: 16, textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
          Dev languages &amp; tools
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(162px,1fr))', gap: 10, maxWidth: 1120, margin: '0 auto' }}>
          {dev.map((icon, i) => <IconCard key={icon.id} icon={icon} index={i} />)}
        </div>
      </section>

      <InstallSection />
      <ShareSection />

      {/* ── FOOTER ── */}
      <footer style={{ padding: '24px 48px', borderTop: '1px solid var(--border)', background: 'var(--bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600, color: 'var(--text)', letterSpacing: '-0.3px' }}>
            Zelicon
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 300, margin: '2px 0 0' }}>Made with obsession. Not shortcuts.</p>
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>© 2026 Zelicon · Free forever</p>
      </footer>

      <PaywallModal />
      <ImportModal />
    </main>
  );
}

export default function Home() {
  return <Suspense><PageContent /></Suspense>;
}
