'use client';
import { useEffect, useRef } from 'react';

// Renders "3D" as a real extruded 3D object — same material/lighting as icons
// Uses Three.js with a bundled JSON font (no external fetch needed)
export default function Hero3DText({ color = '#F0F0F0', size = 160 }: { color?: string; size?: number }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const cleanRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
    const mount = mountRef.current;
    if (!mount) return;

    let raf = 0;
    let started = false;

    const init = async () => {
      const [THREE, { FontLoader }, { TextGeometry }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/FontLoader.js'),
        import('three/examples/jsm/geometries/TextGeometry.js'),
      ]);
      if (!mountRef.current || started) return;
      started = true;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size * 0.55);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.LinearToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, size / (size * 0.55), 0.1, 200);
      camera.position.set(0, 0, 14);

      // Same lighting as icon cards
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(6, 10, 8);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xffffff, 0.8);
      fill.position.set(-8, 2, 5);
      scene.add(fill);
      const rim = new THREE.DirectionalLight(0xffffff, 1.0);
      rim.position.set(2, -6, -10);
      scene.add(rim);

      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(color),
        metalness: 0.0,
        roughness: 0.32,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 0.0,
      });

      // Load Helvetiker font (bundled with three.js examples)
      const loader = new FontLoader();
      loader.load(
        'https://threejs.org/examples/fonts/helvetiker_bold.typeface.json',
        (font) => {
          const geo = new TextGeometry('3D', {
            font,
            size: 2.4,
            depth: 0.9,
            curveSegments: 12,
            bevelEnabled: true,
            bevelThickness: 0.12,
            bevelSize: 0.07,
            bevelSegments: 5,
          });
          geo.computeBoundingBox();
          geo.center();
          geo.computeVertexNormals();

          const mesh = new THREE.Mesh(geo, mat);
          scene.add(mesh);

          let idleT = 0;
          let hovered = false, tX = 0, tY = 0, cX = 0, cY = 0;

          const onMM = (e: MouseEvent) => {
            const r = mount.getBoundingClientRect();
            tY = ((e.clientX - r.left) / r.width - 0.5) * 1.2;
            tX = -((e.clientY - r.top) / r.height - 0.5) * 0.7;
          };
          mount.addEventListener('mousemove', onMM);
          mount.addEventListener('mouseenter', () => { hovered = true; });
          mount.addEventListener('mouseleave', () => { hovered = false; tX = tY = 0; });

          const tick = () => {
            raf = requestAnimationFrame(tick);
            if (hovered) {
              cX += (tX - cX) * 0.09;
              cY += (tY - cY) * 0.09;
            } else {
              idleT += 0.007;
              cY = Math.sin(idleT) * 0.22;
              cX = Math.sin(idleT * 0.55) * 0.09;
              mesh.position.y = Math.sin(idleT * 1.1) * 0.08;
            }
            mesh.rotation.x = cX;
            mesh.rotation.y = cY;
            renderer.render(scene, camera);
          };
          tick();
        }
      );

      cleanRef.current = () => {
        cancelAnimationFrame(raf);
        renderer.dispose();
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      };
    };

    const t = setTimeout(init, 20);
    return () => {
      clearTimeout(t);
      if (cleanRef.current) { cleanRef.current(); cleanRef.current = null; }
    };
  }, [color, size]);

  return (
    <div ref={mountRef} style={{ display: 'inline-block', verticalAlign: 'middle', lineHeight: 0 }} />
  );
}
