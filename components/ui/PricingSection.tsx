'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/app-store';

export default function PricingSection() {
  const { openModal, isUnlocked } = useAppStore();

  return (
    <section id="pricing" style={{ padding: '96px 48px', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 20 }}>
          Pricing
        </p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px,5vw,58px)', lineHeight: 1.08, letterSpacing: '-1.5px', marginBottom: 18 }}>
          Free.<br />
          <em style={{ fontStyle: 'italic', color: 'var(--muted)' }}>If you believe in it.</em>
        </h2>
        <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 480, margin: '0 auto 60px' }}>
          We don&apos;t want your money. We want you to tell one person. That&apos;s the deal.
        </p>

        {/* Single card — the only option */}
        <motion.div
          whileHover={{ y: -4, boxShadow: '0 24px 60px rgba(0,0,0,0.10)' }}
          transition={{ duration: 0.2 }}
          style={{
            background: 'var(--text)', color: 'var(--bg)',
            borderRadius: 28, padding: '44px 48px',
            maxWidth: 480, margin: '0 auto',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Background texture — subtle */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.03,
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 100, padding: '5px 14px', marginBottom: 28, fontSize: 11, color: '#22c55e', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              <span style={{ width: 5, height: 5, background: '#22c55e', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              All 30 icons
            </div>

            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 72, fontWeight: 300, lineHeight: 1, letterSpacing: '-3px', marginBottom: 8 }}>
              $0
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 36, lineHeight: 1.5 }}>
              One post on X. That&apos;s it. Then everything is yours — forever.
            </p>

            <ul style={{ listStyle: 'none', marginBottom: 36, textAlign: 'left' }}>
              {[
                'All 30 launch icons',
                'SVG + PNG formats',
                'No watermark',
                'Future drops included',
                'Personal + commercial use',
                'Use in npm projects',
              ].map((f) => (
                <li key={f} style={{ fontSize: 13, marginBottom: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ color: '#22c55e', fontSize: 14, flexShrink: 0 }}>✓</span>
                  <span style={{ color: 'rgba(255,255,255,0.75)' }}>{f}</span>
                </li>
              ))}
            </ul>

            {!isUnlocked ? (
              <button
                onClick={() => openModal()}
                style={{
                  background: '#fff', color: '#000',
                  border: 'none', borderRadius: 100,
                  padding: '16px 32px', fontSize: 15, fontWeight: 600,
                  cursor: 'pointer', fontFamily: 'inherit', width: '100%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88'; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                Share on X · Get everything free
              </button>
            ) : (
              <div style={{ background: 'rgba(34,197,94,0.15)', borderRadius: 100, padding: '14px', fontSize: 14, fontWeight: 600, color: '#22c55e', textAlign: 'center' }}>
                ✓ All icons unlocked
              </div>
            )}
          </div>
        </motion.div>

        <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 24, lineHeight: 1.7 }}>
          After sharing on X, your icons unlock in 45 minutes. Zero exceptions. Zero tricks.
        </p>
      </div>
    </section>
  );
}
