'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    title: 'One command',
    code: 'npx zelicon@latest',
    desc: 'Run in your project root. Detects npm/yarn/pnpm/bun automatically.',
  },
  {
    num: '02',
    title: 'Drop it in',
    code: `import Icon4D from './components/Icon4D'`,
    desc: 'Auto-generated component lands in your /components folder.',
  },
  {
    num: '03',
    title: 'Use anywhere',
    code: `<Icon4D name="react" size={80} />`,
    desc: 'Any icon. Any size. Hover animation included. Zero config.',
  },
];

export default function InstallSection() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText('npx zelicon@latest');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="install" style={{ padding: '80px 48px', borderTop: '1px solid var(--border)' }}>
      <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 20, textAlign: 'center' }}>
        One-click install
      </p>
      <h2 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(36px, 5vw, 60px)',
        lineHeight: 1.1, letterSpacing: '-1.5px',
        textAlign: 'center', maxWidth: 700, margin: '0 auto 16px',
      }}>
        From zero to<br /><em style={{ fontStyle: 'italic', color: 'var(--muted)' }}>3D icon in 10 seconds.</em>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--muted)', textAlign: 'center', maxWidth: 480, margin: '0 auto 56px', lineHeight: 1.65 }}>
        No Figma exports. No manual SVG wrangling. One command. Steve would approve.
      </p>

      {/* Big command box */}
      <div style={{ maxWidth: 560, margin: '0 auto 56px', position: 'relative' }}>
        <div style={{
          background: '#0F0F0F', borderRadius: 16,
          padding: '20px 28px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 16,
        }}>
          <span style={{ fontFamily: 'monospace', fontSize: 20, color: '#F7F5F0', letterSpacing: '-0.5px' }}>
            <span style={{ color: '#6B6B6B', marginRight: 12 }}>$</span>
            npx zelicon@latest
          </span>
          <button
            onClick={copy}
            style={{
              background: copied ? '#22c55e' : 'rgba(255,255,255,0.1)',
              color: '#fff', border: 'none', borderRadius: 8,
              padding: '8px 16px', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'background 0.2s', flexShrink: 0,
            }}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Steps */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 24, maxWidth: 900, margin: '0 auto',
      }}>
        {STEPS.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 20, padding: '28px 24px',
            }}
          >
            <span style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', fontWeight: 500 }}>
              STEP {step.num}
            </span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, margin: '10px 0 12px' }}>
              {step.title}
            </h3>
            <div style={{
              background: '#0F0F0F', borderRadius: 10, padding: '10px 14px',
              fontFamily: 'monospace', fontSize: 12, color: '#F7F5F0',
              marginBottom: 14, wordBreak: 'break-all',
            }}>
              {step.code}
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Usage example */}
      <div style={{ maxWidth: 560, margin: '48px auto 0' }}>
        <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginBottom: 16, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Full usage
        </p>
        <div style={{ background: '#0F0F0F', borderRadius: 16, padding: '24px 28px' }}>
          <pre style={{ fontFamily: 'monospace', fontSize: 13, color: '#F7F5F0', margin: 0, lineHeight: 1.8, overflowX: 'auto' }}>{`import Icon4D from './components/Icon4D'

// Free (with watermark)
<Icon4D name="react" size={80} />

// Paid — watermark-free
<Icon4D
  name="github"
  size={120}
  accessToken="YOUR_TOKEN"
/>

// With click handler
<Icon4D
  name="docker"
  size={64}
  onClick={() => window.open('https://docker.com')}
/>`}</pre>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', marginTop: 24 }}>
        Works with Next.js, React, Vite, Remix, Astro — any framework with JSX.
      </p>
    </section>
  );
}
