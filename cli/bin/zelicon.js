#!/usr/bin/env node
'use strict';

const { execSync, spawnSync } = require('child_process');
const fs   = require('fs');
const path = require('path');
const https = require('https');
const http  = require('http');

const G  = '\x1b[32m';   // green
const W  = '\x1b[37m';   // white
const DM = '\x1b[2m';    // dim
const R  = '\x1b[0m';    // reset
const B  = '\x1b[1m';    // bold
const CY = '\x1b[36m';   // cyan

const BASE_URL = process.env.ZELICON_URL || 'https://zelicon.com';

const ICONS = [
  'x-twitter','instagram','youtube','github','discord','tiktok',
  'linkedin','reddit','whatsapp','spotify','javascript','typescript',
  'python','rust','go','react','docker','nodejs','graphql','linux'
];

function log(msg)  { process.stdout.write(msg + '\n'); }
function ok(msg)   { log(`${G}✓${R} ${msg}`); }
function info(msg) { log(`${CY}→${R} ${msg}`); }
function dim(msg)  { log(`${DM}  ${msg}${R}`); }
function err(msg)  { log(`\x1b[31m✗${R} ${msg}`); }

function banner() {
  log('');
  log(`${B}${W}  Zelicon${R}  — 3D Icon Library`);
  log(`${DM}  The most beautiful 3D icons ever made.${R}`);
  log('');
}

// Detect package manager
function detectPM() {
  if (fs.existsSync('bun.lockb'))       return 'bun';
  if (fs.existsSync('pnpm-lock.yaml'))  return 'pnpm';
  if (fs.existsSync('yarn.lock'))       return 'yarn';
  return 'npm';
}

function pmAdd(pm) {
  return { npm: 'npm install', yarn: 'yarn add', pnpm: 'pnpm add', bun: 'bun add' }[pm];
}

function fetch(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const client = url.startsWith('https') ? https : http;
    client.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        return fetch(res.headers.location, dest).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(undefined); });
    }).on('error', (e) => { fs.unlink(dest, () => {}); reject(e); });
  });
}

async function cmdInstall() {
  banner();
  const pm = detectPM();
  info(`Package manager: ${B}${pm}${R}`);

  // 1. Install three.js peer dep
  info('Installing three.js...');
  try {
    spawnSync(`${pmAdd(pm)} three`, { shell: true, stdio: 'inherit' });
    ok('three.js installed');
  } catch {
    err('Could not install three — run manually: ' + pmAdd(pm) + ' three');
  }

  // 2. Create components dir
  const compDir = path.join(process.cwd(), 'components');
  fs.mkdirSync(compDir, { recursive: true });

  // 3. Write Icon3D component inline (no network needed)
  const compPath = path.join(compDir, 'Icon3D.jsx');
  fs.writeFileSync(compPath, ICON3D_COMPONENT);
  ok('Created components/Icon3D.jsx');

  // 4. Create zelicon dir for future icon assets
  fs.mkdirSync(path.join(process.cwd(), 'public', 'zelicon'), { recursive: true });
  ok('Created public/zelicon/');

  log('');
  log(`${G}${B}  All done! 🎉${R}`);
  log('');
  log('  Usage:');
  log(`${DM}    import Icon3D from './components/Icon3D'${R}`);
  log(`${DM}    <Icon3D name="react" size={80} />${R}`);
  log('');
  log(`  All icons: zelicon.com/icons`);
  log('');
}

async function cmdAdd(iconId) {
  if (!iconId) {
    err('Usage: npx zelicon add <icon-name>');
    log(`  Available: ${ICONS.join(', ')}`);
    process.exit(1);
  }
  if (!ICONS.includes(iconId)) {
    err(`Unknown icon: ${iconId}`);
    log(`  Available: ${ICONS.join(', ')}`);
    process.exit(1);
  }

  banner();
  info(`Adding ${B}${iconId}${R} to your project...`);

  // Ensure Icon3D component exists
  const compPath = path.join(process.cwd(), 'components', 'Icon3D.jsx');
  if (!fs.existsSync(compPath)) {
    fs.mkdirSync(path.dirname(compPath), { recursive: true });
    fs.writeFileSync(compPath, ICON3D_COMPONENT);
    ok('Created components/Icon3D.jsx');
  }

  ok(`${iconId} ready`);
  log('');
  log('  Use it:');
  log(`${DM}    import Icon3D from './components/Icon3D'${R}`);
  log(`${DM}    <Icon3D name="${iconId}" size={80} />${R}`);
  log('');
}

function cmdList() {
  banner();
  log(`  Available icons (${ICONS.length}):\n`);
  ICONS.forEach(id => log(`  ${CY}·${R} ${id}`));
  log('');
}

// ── Main ──────────────────────────────────────────────────────────────────────
const [,, cmd, ...args] = process.argv;

switch (cmd) {
  case 'install': cmdInstall().catch(e => { err(e.message); process.exit(1); }); break;
  case 'add':     cmdAdd(args[0]).catch(e => { err(e.message); process.exit(1); }); break;
  case 'list':    cmdList(); break;
  default:
    banner();
    log('  Commands:');
    log(`  ${CY}npx zelicon install${R}        — set up Zelicon in your project`);
    log(`  ${CY}npx zelicon add react${R}       — add a specific icon`);
    log(`  ${CY}npx zelicon list${R}            — list all icons`);
    log('');
}

// ── Bundled Icon3D component ──────────────────────────────────────────────────
const ICON3D_COMPONENT = `'use client';
/**
 * Icon3D — Zelicon 3D Icon Component
 * zelicon.com · Free forever
 * 
 * Usage: <Icon3D name="react" size={80} />
 */
import { useEffect, useRef } from 'react';

const BRAND_COLORS = {
  'x-twitter':'E0E0E0','instagram':'E1306C','youtube':'FF0000',
  'github':'24292E','discord':'5865F2','tiktok':'EE1D52',
  'linkedin':'0A66C2','reddit':'FF4500','whatsapp':'25D366','spotify':'1ED760',
  'javascript':'F0DB4F','typescript':'3178C6','python':'3776AB',
  'rust':'CE412B','go':'00ADD8','react':'61DAFB','docker':'2496ED',
  'nodejs':'5FA04E','graphql':'E10098','linux':'FCC624',
};

export default function Icon3D({ name, size = 80, className = '', style = {}, onClick }) {
  const mountRef = useRef(null);
  const cleanRef = useRef(null);

  useEffect(() => {
    if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
    const mount = mountRef.current;
    if (!mount) return;
    const hex = BRAND_COLORS[name] || '888888';
    let raf = 0;

    Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/SVGLoader.js'),
    ]).then(([THREE, { SVGLoader }]) => {
      if (!mountRef.current) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.LinearToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 500);
      camera.position.z = 12;

      scene.add(new THREE.AmbientLight(0xffffff, 0.4));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(6, 10, 8);
      scene.add(key);
      scene.add(Object.assign(new THREE.DirectionalLight(0xffffff, 0.8), { position: { x:-8,y:2,z:5 } }));
      scene.add(Object.assign(new THREE.DirectionalLight(0xffffff, 1.0), { position: { x:2,y:-6,z:-10 } }));

      const color = new THREE.Color('#' + hex);
      const mat = new THREE.MeshPhysicalMaterial({ color, metalness:0, roughness:0.35, clearcoat:1, clearcoatRoughness:0.1, envMapIntensity:0 });

      fetch('https://zelicon.com/api/icons/' + name + '/path')
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (!data?.path) return;
          const svgStr = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="' + data.path + '"/></svg>';
          const shapes = new SVGLoader().parse(svgStr).paths.flatMap(p => SVGLoader.createShapes(p));
          const group = new THREE.Group();
          shapes.forEach(shape => {
            const geo = new THREE.ExtrudeGeometry(shape, { depth:3, bevelEnabled:true, bevelThickness:0.4, bevelSize:0.25, bevelSegments:5, curveSegments:48 });
            geo.computeVertexNormals();
            group.add(new THREE.Mesh(geo, mat));
          });
          const box = new THREE.Box3().setFromObject(group);
          const c = box.getCenter(new THREE.Vector3());
          const s = box.getSize(new THREE.Vector3());
          group.children.forEach(m => m.geometry.translate(-c.x,-c.y,-c.z/2));
          const sc = 4.5/Math.max(s.x,s.y);
          group.scale.set(sc,-sc,sc);
          scene.add(group);

          let hovered=false, tX=0, tY=0, cX=0, cY=0, t=Math.random()*Math.PI*2;
          const onMM = e => { const r=mount.getBoundingClientRect(); tY=((e.clientX-r.left)/r.width-.5)*1.4; tX=-((e.clientY-r.top)/r.height-.5)*.9; };
          mount.addEventListener('mousemove',onMM);
          mount.addEventListener('mouseenter',()=>hovered=true);
          mount.addEventListener('mouseleave',()=>{ hovered=false; tX=tY=0; });

          const tick = () => {
            raf = requestAnimationFrame(tick);
            if (hovered) { cX+=(tX-cX)*.1; cY+=(tY-cY)*.1; }
            else { t+=.009; cY=Math.sin(t)*.28; cX=Math.sin(t*.55)*.1; group.position.y=Math.sin(t*1.2)*.12; }
            group.rotation.x=cX; group.rotation.y=cY;
            renderer.render(scene,camera);
          };
          tick();
          cleanRef.current = () => { cancelAnimationFrame(raf); mount.removeEventListener('mousemove',onMM); renderer.dispose(); if(mount.contains(renderer.domElement))mount.removeChild(renderer.domElement); };
        });
    });
    return () => { if(cleanRef.current){cleanRef.current();cleanRef.current=null;} cancelAnimationFrame(raf); };
  }, [name, size]);

  return <div ref={mountRef} className={className} style={{ width:size, height:size, display:'inline-block', cursor:onClick?'pointer':'default', ...style }} onClick={onClick} />;
}
`;
