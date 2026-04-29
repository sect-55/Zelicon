'use client';

import { useEffect, useRef, useState } from 'react';
import { loadThree, getShapes } from '@/lib/three-manager';
import { BRAND_PATHS } from '@/lib/brand-paths';

interface Props {
  iconId: string;
  isLocked: boolean;
  watermark: boolean;
  waitMinutes?: number;
  size?: number;
}

export default function Icon3DCanvas({
  iconId, isLocked, watermark, waitMinutes = 0, size = 150,
}: Props) {
  const mountRef  = useRef<HTMLDivElement>(null);
  const cleanRef  = useRef<(() => void) | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
    const mount = mountRef.current;
    if (!mount) return;

    const entry = BRAND_PATHS[iconId];
    if (!entry) return;

    let alive = true;
    let raf   = 0;

    // getShapes uses the shared cache — if preloadAll() ran first,
    // this resolves instantly with no parsing work
    Promise.all([loadThree(), getShapes(iconId)]).then(([{ THREE }, shapes]) => {
      if (!alive || !mountRef.current) return;
      if (shapes.length === 0) return;

      // ── Renderer ─────────────────────────────────────────
      const renderer = new THREE.WebGLRenderer({
        antialias: true, alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping     = THREE.LinearToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = false;
      mount.appendChild(renderer.domElement);

      // ── Scene + Camera ────────────────────────────────────
      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 500);
      camera.position.z = 12;

      // 3-point studio lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(6, 10, 8); scene.add(key);
      const fill = new THREE.DirectionalLight(0xffffff, 0.8);
      fill.position.set(-8, 2, 5); scene.add(fill);
      const rim = new THREE.DirectionalLight(0xffffff, 1.0);
      rim.position.set(2, -6, -10); scene.add(rim);

      // ── Material ──────────────────────────────────────────
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(`#${entry.hex}`),
        metalness: 0, roughness: 0.35,
        clearcoat: 1.0, clearcoatRoughness: 0.1,
        envMapIntensity: 0,
      });

      // ── Build geometry from cached shapes ─────────────────
      const group = new THREE.Group();
      for (const shape of shapes) {
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: 3, bevelEnabled: true,
          bevelThickness: 0.4, bevelSize: 0.25,
          bevelSegments: 5, curveSegments: 48,
        });
        geo.computeVertexNormals();
        group.add(new THREE.Mesh(geo, mat));
      }

      // Center + scale
      const box    = new THREE.Box3().setFromObject(group);
      const center = box.getCenter(new THREE.Vector3());
      const sz     = box.getSize(new THREE.Vector3());
      group.children.forEach(m =>
        (m as import('three').Mesh).geometry.translate(-center.x, -center.y, -center.z / 2)
      );
      group.scale.set(
        4.5 / Math.max(sz.x, sz.y),
        -4.5 / Math.max(sz.x, sz.y),
        4.5 / Math.max(sz.x, sz.y)
      );
      scene.add(group);

      // ── Overlays ──────────────────────────────────────────
      if (watermark) {
        const wm = buildWatermark(THREE);
        wm.position.set(0, -3.0, 0.5);
        scene.add(wm);
      }
      if (waitMinutes > 0) scene.add(buildWaitOverlay(THREE, waitMinutes));

      // ── Mouse parallax ────────────────────────────────────
      let hovered = false, tX = 0, tY = 0, cX = 0, cY = 0;
      let idleT = Math.random() * Math.PI * 2;

      const onMove = (e: MouseEvent) => {
        const r = mount.getBoundingClientRect();
        tY = ((e.clientX - r.left) / r.width  - 0.5) * 1.4;
        tX = -((e.clientY - r.top)  / r.height - 0.5) * 0.9;
      };
      mount.addEventListener('mousemove',   onMove);
      mount.addEventListener('mouseenter',  () => { hovered = true; });
      mount.addEventListener('mouseleave',  () => { hovered = false; tX = tY = 0; });

      // ── Render loop ───────────────────────────────────────
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (hovered) {
          cX += (tX - cX) * 0.1;
          cY += (tY - cY) * 0.1;
        } else {
          idleT += 0.009;
          cY = Math.sin(idleT) * 0.28;
          cX = Math.sin(idleT * 0.55) * 0.1;
          group.position.y = Math.sin(idleT * 1.2) * 0.12;
        }
        group.rotation.x = cX;
        group.rotation.y = cY;
        renderer.render(scene, camera);
      };
      tick();

      if (alive) setLoaded(true);

      cleanRef.current = () => {
        cancelAnimationFrame(raf);
        mount.removeEventListener('mousemove',  onMove);
        renderer.dispose();
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      };
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
    };
  }, [iconId, watermark, waitMinutes, size]);

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      {/* SVG skeleton — visible immediately, zero JS */}
      {!loaded && <SkeletonIcon size={size} />}

      {/* WebGL canvas — fades in when 3D is ready */}
      <div
        ref={mountRef}
        style={{
          position: 'absolute', inset: 0,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.4s ease',
          cursor: 'pointer',
          filter: isLocked ? 'brightness(0.4) saturate(0.15)' : 'none',
        }}
      />
    </div>
  );
}

/* ── SVG skeleton spinner ──────────────────────────────────────────────────
   Pure SVG SMIL animations — no JS, no CSS, renders in <1ms.
──────────────────────────────────────────────────────────────────────────── */
function SkeletonIcon({ size }: { size: number }) {
  const cx   = size / 2;
  const cy   = size / 2;
  const r    = size * 0.22;
  const sw   = Math.max(2.5, size * 0.024);
  const dash = r * Math.PI * 0.62;
  const gap  = r * Math.PI * 2;
  const gid  = `zsk${size}`;

  return (
    <svg
      width={size} height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'absolute', inset: 0, display: 'block' }}
    >
      <defs>
        <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#1c1c1c">
            <animate attributeName="stop-color" values="#1c1c1c;#303030;#1c1c1c" dur="1.5s" repeatCount="indefinite"/>
          </stop>
          <stop offset="50%"  stopColor="#2c2c2c">
            <animate attributeName="stop-color" values="#2c2c2c;#3e3e3e;#2c2c2c" dur="1.5s" repeatCount="indefinite"/>
          </stop>
          <stop offset="100%" stopColor="#1c1c1c">
            <animate attributeName="stop-color" values="#1c1c1c;#303030;#1c1c1c" dur="1.5s" repeatCount="indefinite"/>
          </stop>
        </linearGradient>
      </defs>

      {/* Track ring */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#161616" strokeWidth={sw}/>

      {/* Spinning arc */}
      <circle cx={cx} cy={cy} r={r} fill="none"
        stroke={`url(#${gid})`} strokeWidth={sw}
        strokeDasharray={`${dash} ${gap}`} strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
      >
        <animateTransform attributeName="transform" type="rotate"
          from={`-90 ${cx} ${cy}`} to={`270 ${cx} ${cy}`}
          dur="0.9s" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1"/>
      </circle>

      {/* Pulsing centre dot */}
      <circle cx={cx} cy={cy} r={sw} fill="#202020">
        <animate attributeName="r"
          values={`${sw * 0.7};${sw * 1.4};${sw * 0.7}`}
          dur="1.5s" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;0.5;1"
          keySplines="0.4 0 0.6 1;0.4 0 0.6 1"/>
        <animate attributeName="fill"
          values="#202020;#2e2e2e;#202020" dur="1.5s" repeatCount="indefinite"/>
      </circle>
    </svg>
  );
}

/* ── Helpers ─────────────────────────────────────────────────────────────── */
function buildWatermark(THREE: typeof import('three')): import('three').Mesh {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 72;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgba(0,0,0,0.58)';
  ctx.roundRect(4, 4, 504, 64, 10);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = 'bold 19px "Helvetica Neue",Arial,sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('zelicon.com — free preview', 256, 36);
  const tex = new THREE.CanvasTexture(c);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 0.58),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
}

function buildWaitOverlay(THREE: typeof import('three'), mins: number): import('three').Mesh {
  const c = document.createElement('canvas');
  c.width = 280; c.height = 280;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgba(0,0,0,0.80)';
  ctx.roundRect(0, 0, 280, 280, 20); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
  ctx.font = '44px Arial'; ctx.fillText('⏳', 140, 100);
  ctx.font = 'bold 28px Arial'; ctx.fillText(`${mins}m left`, 140, 168);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 5.5),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
  );
}
