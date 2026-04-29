'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/app-store';
import { ICONS } from '@/lib/icons-data';

type Step = 'install' | 'use' | 'share';

export default function ImportModal() {
  const { importModalIconId, closeImportModal } = useAppStore();
  const [step, setStep] = useState<Step>('install');
  const [copied, setCopied] = useState('');

  const icon = ICONS.find(i => i.id === importModalIconId);
  const close = useCallback(() => { closeImportModal(); setStep('install'); }, [closeImportModal]);

  const copy = useCallback(async (text: string, key: string) => {
    try { await navigator.clipboard.writeText(text); } catch { window.prompt('Copy:', text); return; }
    setCopied(key);
    setTimeout(() => setCopied(k => k === key ? '' : k), 2000);
  }, []);

  if (!importModalIconId || !icon) return null;

  const installCmd = 'npm install zelicon three';
  const useCode = `import { Icon3D } from 'zelicon'\n\n<Icon3D name="${icon.id}" size={80} />`;
  const tweet = `Just added the ${icon.name} 3D icon to my project.\n\n@sect_55 has a free 3D icon library - every brand logo, extruded and alive.\n\nhttps://zelicon.vercel.app/ #design #devtools`;

  const glass: React.CSSProperties = {
    background: 'rgba(255,255,255,0.04)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 14, padding: '14px 16px',
  };

  const CopyBtn = ({ text, k }: { text: string; k: string }) => (
    <button onClick={() => copy(text, k)} style={{
      background: copied === k ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)',
      border: '1px solid var(--border-hi)', borderRadius: 6,
      color: copied === k ? 'var(--text)' : 'var(--text-2)',
      fontSize: 10, fontWeight: 600, padding: '4px 10px',
      cursor: 'pointer', fontFamily: 'var(--font-mono)',
      transition: 'all 0.2s', flexShrink: 0,
    }}>{copied === k ? '✓' : 'copy'}</button>
  );

  const btnPrimary: React.CSSProperties = {
    background: 'var(--text)', color: 'var(--bg)', border: 'none',
    borderRadius: 100, padding: '14px', fontSize: 14, fontWeight: 600,
    cursor: 'pointer', fontFamily: 'var(--font-sans)', width: '100%',
    transition: 'opacity 0.15s',
  };
  const btnGhost: React.CSSProperties = {
    background: 'transparent', color: 'var(--text-2)',
    border: '1px solid var(--border)', borderRadius: 100,
    padding: '13px', fontSize: 13, cursor: 'pointer',
    fontFamily: 'var(--font-sans)', width: '100%',
  };

  return (
    <AnimatePresence>
      <motion.div
        key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={e => e.target === e.currentTarget && close()}
        style={{
          position: 'fixed', inset: 0, zIndex: 1001,
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(28px) saturate(180%)',
          WebkitBackdropFilter: 'blur(28px) saturate(180%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        }}
      >
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.28, ease: [0.23,1,0.32,1] }}
          style={{
            background: 'rgba(12,12,12,0.95)',
            backdropFilter: 'blur(40px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 28, padding: '40px 36px',
            maxWidth: 460, width: '100%', position: 'relative',
          }}
        >
          <button onClick={close} style={{ position: 'absolute', top: 16, right: 20, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-3)', lineHeight: 1 }}>×</button>

          {/* Progress bar */}
          <div style={{ display: 'flex', gap: 5, marginBottom: 34 }}>
            {(['install','use','share'] as Step[]).map((s, i) => {
              const done = ['install','use','share'].indexOf(step) >= i;
              return <div key={s} style={{ height: 2, flex: 1, borderRadius: 2, background: done ? 'var(--text)' : 'var(--border-hi)', transition: 'background 0.35s' }} />;
            })}
          </div>

          {/* INSTALL */}
          {step === 'install' && (
            <div>
              <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18, fontFamily: 'var(--font-mono)' }}>01 · Install</p>
              <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 28, fontWeight: 600, lineHeight: 1.05, marginBottom: 10, letterSpacing: '-0.8px', color: 'var(--text)' }}>
                {icon.name} in 3D.<br /><span style={{ color: 'var(--text-2)' }}>Your project. Now.</span>
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 22, fontWeight: 300 }}>
                Run in your project root. Installs three.js, copies the component.
              </p>
              <div style={{ ...glass, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text)' }}>{installCmd}</code>
                <CopyBtn text={installCmd} k="install" />
              </div>
              <p style={{ fontSize: 10, color: 'var(--text-3)', marginBottom: 28, fontFamily: 'var(--font-mono)' }}>npm · yarn · pnpm · bun — auto-detected</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button style={btnPrimary} onClick={() => setStep('use')} onMouseEnter={e=>{e.currentTarget.style.opacity='0.85';}} onMouseLeave={e=>{e.currentTarget.style.opacity='1';}}>
                  Done — show me how to use it →
                </button>
              </div>
            </div>
          )}

          {/* USE */}
          {step === 'use' && (
            <div>
              <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18, fontFamily: 'var(--font-mono)' }}>02 · Use it</p>
              <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 28, fontWeight: 600, lineHeight: 1.05, marginBottom: 10, letterSpacing: '-0.8px', color: 'var(--text)' }}>
                One import.<br /><span style={{ color: 'var(--text-2)' }}>It just works.</span>
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 20, fontWeight: 300 }}>Parallax on hover. Idle animation. Zero config.</p>
              <div style={{ ...glass, marginBottom: 28, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 10, right: 10 }}><CopyBtn text={useCode} k="use" /></div>
                <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)', margin: 0, lineHeight: 1.85, paddingRight: 50, overflowX: 'auto' }}>{useCode}</pre>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button style={btnPrimary} onClick={() => setStep('share')} onMouseEnter={e=>{e.currentTarget.style.opacity='0.85';}} onMouseLeave={e=>{e.currentTarget.style.opacity='1';}}>
                  {`It's in my project ✓`}
                </button>
                <button style={btnGhost} onClick={() => setStep('install')}>← Back</button>
              </div>
            </div>
          )}

          {/* SHARE — One more thing */}
          {step === 'share' && (
            <div>
              <p style={{ fontSize: 10, color: 'var(--text-3)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 18, fontFamily: 'var(--font-mono)' }}>03 · One more thing</p>
              <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 32, fontWeight: 600, lineHeight: 1.0, marginBottom: 12, letterSpacing: '-1px', color: 'var(--text)' }}>
                One more thing.
              </h2>
              <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.75, marginBottom: 10, fontWeight: 300 }}>
                Zelicon is free. It grows by word of mouth — not ads. Just people who love great work telling others.
              </p>
              <p style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500, lineHeight: 1.6, marginBottom: 22 }}>
                If you found this useful — tell someone.
              </p>
              <div style={{ ...glass, marginBottom: 20 }}>
                <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.75, margin: 0, whiteSpace: 'pre-line', fontWeight: 300, fontFamily: 'var(--font-sans)' }}>{tweet}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button style={btnPrimary}
                  onClick={() => window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(tweet)}`, '_blank', 'width=600,height=500')}
                  onMouseEnter={e=>{e.currentTarget.style.opacity='0.85';}}
                  onMouseLeave={e=>{e.currentTarget.style.opacity='1';}}>
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    Share on X
                  </span>
                </button>
                <button style={btnGhost} onClick={close}>Close</button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
