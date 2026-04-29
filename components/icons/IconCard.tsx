'use client';
import { useCallback } from 'react';
import { motion } from 'framer-motion';
import Icon3DCanvas from './Icon3DCanvas';
import type { Icon3D } from '@/lib/icons-data';
import { useAppStore } from '@/store/app-store';

interface Props { icon: Icon3D; index: number; }

export default function IconCard({ icon, index }: Props) {
  const { openImportModal } = useAppStore();
  const handleClick = useCallback(() => openImportModal(icon.id), [icon.id, openImportModal]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.03, ease: [0.23,1,0.32,1] }}
      onClick={handleClick}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.97 }}
      style={{
        position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        padding: '16px 10px 14px',
        background: 'rgba(255,255,255,0.02)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid var(--border)',
        borderRadius: 20, cursor: 'pointer', userSelect: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s, background 0.2s',
      }}
      onMouseEnter={e=>{
        e.currentTarget.style.borderColor = 'var(--border-hi)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5)';
      }}
      onMouseLeave={e=>{
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Import hint */}
      <span style={{
        position: 'absolute', top: 10, right: 10,
        fontSize: 9, color: 'var(--text-3)',
        fontFamily: 'var(--font-mono)', letterSpacing: '0.04em',
      }}>add →</span>

      <Icon3DCanvas iconId={icon.id} isLocked={false} watermark={false} size={150} />

      <span style={{
        fontSize: 12, fontWeight: 500, color: 'var(--text-2)',
        textAlign: 'center', fontFamily: 'var(--font-sans)',
      }}>{icon.name}</span>
    </motion.div>
  );
}
