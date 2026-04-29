'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/app-store';

export default function PaywallModal() {
  const { modalOpen, closeModal } = useAppStore();
  if (!modalOpen) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={e => e.target === e.currentTarget && closeModal()}
        style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'var(--bg-2)', border: '1px solid var(--border-hi)', borderRadius: 28, padding: '40px 36px', maxWidth: 400, width: '100%', position: 'relative', textAlign: 'center' }}
        >
          <button onClick={closeModal} style={{ position: 'absolute', top: 16, right: 20, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-3)' }}>×</button>
          <div style={{ fontSize: 40, marginBottom: 20 }}>✦</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, marginBottom: 12, color: 'var(--text)', letterSpacing: '-0.5px' }}>Everything is free.</h2>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 28 }}>All 20 icons. No account. No paywall. Click any icon to install it in your project.</p>
          <button onClick={closeModal} style={{ background: 'var(--text)', color: 'var(--bg)', border: 'none', borderRadius: 100, padding: '14px 32px', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', width: '100%' }}>Got it →</button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
