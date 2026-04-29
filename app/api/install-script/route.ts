import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/security';

// The Icon3D component source bundled directly into the install script
const ICON3D_SRC = `'use client';
/**
 * Icon3D — Zelicon 3D Icon Component
 * zelicon.com · Free forever
 */
import { useEffect, useRef } from 'react';

const COLORS = {
  'x-twitter':'E0E0E0','instagram':'E1306C','youtube':'FF0000',
  'github':'24292E','discord':'5865F2','tiktok':'EE1D52',
  'linkedin':'0A66C2','reddit':'FF4500','whatsapp':'25D366','spotify':'1ED760',
  'javascript':'F0DB4F','typescript':'3178C6','python':'3776AB',
  'rust':'CE412B','go':'00ADD8','react':'61DAFB','docker':'2496ED',
  'nodejs':'5FA04E','graphql':'E10098','linux':'FCC624',
};

export default function Icon3D({ name, size = 80, className, style, onClick }) {
  const ref = useRef(null);
  const clean = useRef(null);

  useEffect(() => {
    if (clean.current) { clean.current(); clean.current = null; }
    const mount = ref.current;
    if (!mount) return;
    let raf = 0;

    Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/SVGLoader.js'),
    ]).then(([THREE, { SVGLoader }]) => {
      if (!ref.current) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.LinearToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 500);
      cam.position.z = 12;
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const kl = new THREE.DirectionalLight(0xffffff, 2.2);
      kl.position.set(6, 10, 8); scene.add(kl);
      const fl = new THREE.DirectionalLight(0xffffff, 0.8);
      fl.position.set(-8, 2, 5); scene.add(fl);
      const rl2 = new THREE.DirectionalLight(0xffffff, 1.0);
      rl2.position.set(2, -6, -10); scene.add(rl2);

      const color = new THREE.Color('#' + (COLORS[name] || '888888'));
      const mat = new THREE.MeshPhysicalMaterial({
        color, metalness: 0, roughness: 0.35,
        clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0,
      });

      fetch('https://zelicon.com/api/icons/' + name + '/path')
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (!data?.path) return;
          const loader = new SVGLoader();
          const svgStr = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="' + data.path + '"/></svg>';
          const shapes = loader.parse(svgStr).paths.flatMap(p => SVGLoader.createShapes(p));
          const g = new THREE.Group();
          shapes.forEach(s => {
            const geo = new THREE.ExtrudeGeometry(s, {
              depth: 3, bevelEnabled: true, bevelThickness: 0.4,
              bevelSize: 0.25, bevelSegments: 5, curveSegments: 48,
            });
            geo.computeVertexNormals();
            g.add(new THREE.Mesh(geo, mat));
          });
          const box = new THREE.Box3().setFromObject(g);
          const center = box.getCenter(new THREE.Vector3());
          const sz = box.getSize(new THREE.Vector3());
          g.children.forEach(m => m.geometry.translate(-center.x, -center.y, -center.z / 2));
          const sc = 4.5 / Math.max(sz.x, sz.y);
          g.scale.set(sc, -sc, sc);
          scene.add(g);

          let hov = false, tX = 0, tY = 0, cX = 0, cY = 0, t = Math.random() * Math.PI * 2;
          const onMM = e => {
            const r = mount.getBoundingClientRect();
            tY = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
            tX = -((e.clientY - r.top) / r.height - 0.5) * 0.9;
          };
          mount.addEventListener('mousemove', onMM);
          mount.addEventListener('mouseenter', () => { hov = true; });
          mount.addEventListener('mouseleave', () => { hov = false; tX = tY = 0; });

          const tick = () => {
            raf = requestAnimationFrame(tick);
            if (hov) { cX += (tX - cX) * 0.1; cY += (tY - cY) * 0.1; }
            else { t += 0.009; cY = Math.sin(t) * 0.28; cX = Math.sin(t * 0.55) * 0.1; g.position.y = Math.sin(t * 1.2) * 0.12; }
            g.rotation.x = cX; g.rotation.y = cY;
            renderer.render(scene, cam);
          };
          tick();
          clean.current = () => {
            cancelAnimationFrame(raf);
            mount.removeEventListener('mousemove', onMM);
            renderer.dispose();
            if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
          };
        });
    });
    return () => { if (clean.current) { clean.current(); clean.current = null; } cancelAnimationFrame(raf); };
  }, [name, size]);

  return (
    <div ref={ref} className={className}
      style={{ width: size, height: size, display: 'inline-block', cursor: onClick ? 'pointer' : 'default', ...style }}
      onClick={onClick}
    />
  );
}
`;

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`install:${ip}`, 20, 60_000);
  if (!rl.allowed) return new NextResponse('Rate limited', { status: 429 });

  // Escape the component source for embedding in a template literal
  const escaped = ICON3D_SRC
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');

  const script = `#!/usr/bin/env node
'use strict';
// Zelicon Installer — zelicon.com
const { spawnSync } = require('child_process');
const fs   = require('fs');
const path = require('path');

const G='\\x1b[32m',R='\\x1b[0m',B='\\x1b[1m',C='\\x1b[36m',D='\\x1b[2m';
const ok   = m => process.stdout.write(G+'✓'+R+' '+m+'\\n');
const info = m => process.stdout.write(C+'→'+R+' '+m+'\\n');
const log  = m => process.stdout.write(m+'\\n');

log('');
log(B+'  Zelicon'+R+' — 3D Icon Library');
log(D+'  zelicon.com'+R);
log('');

const cwd = process.cwd();
const pm = fs.existsSync('bun.lockb') ? 'bun' :
           fs.existsSync('pnpm-lock.yaml') ? 'pnpm' :
           fs.existsSync('yarn.lock') ? 'yarn' : 'npm';
const add = { npm:'npm install', yarn:'yarn add', pnpm:'pnpm add', bun:'bun add' }[pm];

info('Package manager: '+B+pm+R);
info('Installing three.js...');
const r = spawnSync(add+' three', { shell:true, stdio:'inherit', cwd });
if (r.status === 0) ok('three.js installed');
else log('  ⚠ Run manually: '+add+' three');

const compDir = path.join(cwd, 'components');
fs.mkdirSync(compDir, { recursive:true });

const src = \`${escaped}\`;
fs.writeFileSync(path.join(compDir, 'Icon3D.jsx'), src);
ok('Created components/Icon3D.jsx');

log('');
log(G+B+'  Done! 🎉'+R);
log('');
log('  Usage:');
log(D+"    import Icon3D from './components/Icon3D'"+R);
log(D+'    <Icon3D name="react" size={80} />'+R);
log(D+'    <Icon3D name="github" size={120} />'+R);
log('');
log('  All 20 icons: zelicon.com/icons');
log('');
`;

  return new NextResponse(script, {
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
