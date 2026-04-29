'use client';
/**
 * Icon3D — Zelicon 3D Icon Component
 * Install: npm install zelicon three
 * Usage:   import { Icon3D } from 'zelicon'
 *          <Icon3D name="react" size={80} />
 * 
 * All icons: zelicon.com
 */

import { useEffect, useRef } from 'react';

const BRAND_COLORS = {
  'x-twitter': 'E0E0E0', 'instagram': 'E1306C', 'youtube': 'FF0000',
  'github': '24292E', 'discord': '5865F2', 'tiktok': 'EE1D52',
  'linkedin': '0A66C2', 'reddit': 'FF4500', 'whatsapp': '25D366',
  'spotify': '1ED760', 'javascript': 'F0DB4F', 'typescript': '3178C6',
  'python': '3776AB', 'rust': 'CE412B', 'go': '00ADD8',
  'react': '61DAFB', 'docker': '2496ED', 'nodejs': '5FA04E',
  'graphql': 'E10098', 'linux': 'FCC624',
};

const CACHE = {};

async function fetchPath(name) {
  if (CACHE[name]) return CACHE[name];
  try {
    const r = await fetch(`https://zelicon.com/api/icons/${name}/path`);
    if (!r.ok) return null;
    const d = await r.json();
    CACHE[name] = d.path;
    return d.path;
  } catch {
    return null;
  }
}

export function Icon3D({
  name,
  size = 80,
  className,
  style,
  onClick,
}) {
  const mountRef = useRef(null);
  const cleanRef = useRef(null);

  useEffect(() => {
    if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
    const mount = mountRef.current;
    if (!mount) return;
    let raf = 0;
    let alive = true;

    async function init() {
      const [THREE, { SVGLoader }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/SVGLoader.js'),
      ]);
      if (!alive || !mountRef.current) return;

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

      // 3-point studio lighting
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(6, 10, 8); scene.add(key);
      const fill = new THREE.DirectionalLight(0xffffff, 0.8);
      fill.position.set(-8, 2, 5); scene.add(fill);
      const rim = new THREE.DirectionalLight(0xffffff, 1.0);
      rim.position.set(2, -6, -10); scene.add(rim);

      const brandColor = new THREE.Color('#' + (BRAND_COLORS[name] || '888888'));
      const mat = new THREE.MeshPhysicalMaterial({
        color: brandColor,
        metalness: 0,
        roughness: 0.35,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 0,
      });

      // Fetch SVG path and build geometry
      const svgPath = await fetchPath(name);
      if (!alive) return;

      if (svgPath) {
        const loader = new SVGLoader();
        const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${svgPath}"/></svg>`;
        const parsed = loader.parse(svgStr);
        const shapes = parsed.paths.flatMap(p => SVGLoader.createShapes(p));

        const group = new THREE.Group();
        for (const shape of shapes) {
          const geo = new THREE.ExtrudeGeometry(shape, {
            depth: 3,
            bevelEnabled: true,
            bevelThickness: 0.4,
            bevelSize: 0.25,
            bevelSegments: 5,
            curveSegments: 48,
          });
          geo.computeVertexNormals();
          group.add(new THREE.Mesh(geo, mat));
        }

        // Center and scale
        const box = new THREE.Box3().setFromObject(group);
        const center = box.getCenter(new THREE.Vector3());
        const sz = box.getSize(new THREE.Vector3());
        group.children.forEach(m => m.geometry.translate(-center.x, -center.y, -center.z / 2));
        const scale = 4.5 / Math.max(sz.x, sz.y);
        group.scale.set(scale, -scale, scale);
        scene.add(group);

        // Mouse parallax
        let hovered = false, tX = 0, tY = 0, cX = 0, cY = 0;
        let idleT = Math.random() * Math.PI * 2;

        const onMove = (e) => {
          const rect = mount.getBoundingClientRect();
          tY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
          tX = -((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
        };
        mount.addEventListener('mousemove', onMove);
        mount.addEventListener('mouseenter', () => { hovered = true; });
        mount.addEventListener('mouseleave', () => { hovered = false; tX = tY = 0; });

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

        cleanRef.current = () => {
          alive = false;
          cancelAnimationFrame(raf);
          mount.removeEventListener('mousemove', onMove);
          renderer.dispose();
          if (mount.contains(renderer.domElement)) {
            mount.removeChild(renderer.domElement);
          }
        };
      }
    }

    init();
    return () => {
      alive = false;
      if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
      cancelAnimationFrame(raf);
    };
  }, [name, size]);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{
        width: size,
        height: size,
        display: 'inline-block',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      onClick={onClick}
    />
  );
}

export default Icon3D;
