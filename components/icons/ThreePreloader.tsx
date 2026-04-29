'use client';
import { useEffect } from 'react';
import { preloadAll } from '@/lib/three-manager';

// Fires immediately on page mount during browser idle time.
// Downloads Three.js once and pre-parses all 20 SVG paths into Shape[] objects.
// By the time the user scrolls to the icon grid, everything is warm in cache.
export default function ThreePreloader() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const kick = () => preloadAll();
    if ('requestIdleCallback' in window) {
      // Use idle time — won't delay first paint at all
      (window as typeof window & { requestIdleCallback: (cb: () => void, opts?: object) => void })
        .requestIdleCallback(kick, { timeout: 1500 });
    } else {
      setTimeout(kick, 100);
    }
  }, []);
  return null;
}
