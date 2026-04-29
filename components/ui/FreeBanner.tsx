'use client';

import { useAppStore } from '@/store/app-store';
import { motion, AnimatePresence } from 'framer-motion';

export default function FreeBanner() {
  const { xIconImported, isUnlocked, openModal, getUnlockedCount } = useAppStore();

  if (isUnlocked || !xIconImported) return null;

  const unlocked = getUnlockedCount();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 64, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 90,
          background: 'var(--text)', color: 'var(--bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 16, padding: '13px 24px', flexWrap: 'wrap',
        }}
      >
        <span style={{ fontSize: 13 }}>
          {unlocked} of 20 icons unlocked · a new one every day
        </span>
        <span style={{ opacity: 0.35, fontSize: 12 }}>·</span>
        <button
          onClick={() => openModal()}
          style={{
            background: '#FF0069', color: '#fff',
            border: 'none', borderRadius: 100,
            padding: '6px 18px', fontSize: 12, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
          Share on X · unlock all now
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
