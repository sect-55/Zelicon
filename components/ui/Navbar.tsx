'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.23,1,0.32,1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 48px',
        background: scrolled ? 'rgba(5,5,5,0.92)' : 'rgba(5,5,5,0.6)',
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
        borderBottom: `1px solid ${scrolled ? 'var(--border-hi)' : 'var(--border)'}`,
        transition: 'background 0.3s, border-color 0.3s',
      }}
    >
      {/* Wordmark — Geist 600, clean, no decoration */}
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 600, color: 'var(--text)', letterSpacing: '-0.4px' }}>
        Zelicon
      </div>

      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {[['#icons','Icons']].map(([href, label]) => (
          <a key={href} href={href} style={{ fontSize: 14, color: 'var(--text-2)', textDecoration: 'none', fontFamily: 'var(--font-sans)', fontWeight: 400, transition: 'color 0.2s', letterSpacing: '-0.01em' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-2)'; }}
          >{label}</a>
        ))}
        <a href="#install" style={{
          background: 'var(--text)', color: 'var(--bg)', borderRadius: 100,
          padding: '8px 20px', fontSize: 13, fontWeight: 500,
          textDecoration: 'none', fontFamily: 'var(--font-sans)',
          letterSpacing: '-0.01em', transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.82'; }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
        >Get started</a>
      </div>
    </motion.nav>
  );
}
