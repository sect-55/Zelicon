// Singleton Three.js manager
// Loads THREE once, parses all 20 SVG paths once, caches geometries
// Result: every icon gets its geometry immediately from cache on mount

import { BRAND_PATHS } from './brand-paths';

type ThreeModules = {
  THREE: typeof import('three');
  SVGLoader: typeof import('three/examples/jsm/loaders/SVGLoader.js')['SVGLoader'];
};

// Single promise — Three.js loads exactly once for the whole page
let threePromise: Promise<ThreeModules> | null = null;

export function loadThree(): Promise<ThreeModules> {
  if (!threePromise) {
    threePromise = Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/SVGLoader.js'),
    ]).then(([THREE, { SVGLoader }]) => ({ THREE, SVGLoader }));
  }
  return threePromise;
}

// Geometry cache — built once, reused by every icon canvas
const geoCache = new Map<string, import('three').Shape[]>();

export async function getShapes(iconId: string): Promise<import('three').Shape[]> {
  if (geoCache.has(iconId)) return geoCache.get(iconId)!;

  const { THREE, SVGLoader } = await loadThree();
  const entry = BRAND_PATHS[iconId];
  if (!entry) return [];

  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${entry.path}"/></svg>`;
  const loader = new SVGLoader();
  const parsed = loader.parse(svgStr);
  const shapes = parsed.paths.flatMap(p => SVGLoader.createShapes(p));

  geoCache.set(iconId, shapes);
  return shapes;
}

// Kick off: preload Three.js + parse ALL icon paths at once
// Called on page mount — everything is warm before icons scroll into view
export function preloadAll(): void {
  loadThree().then(({ THREE, SVGLoader }) => {
    const ids = Object.keys(BRAND_PATHS);
    ids.forEach(id => {
      if (geoCache.has(id)) return;
      const entry = BRAND_PATHS[id];
      if (!entry) return;
      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${entry.path}"/></svg>`;
      const loader = new SVGLoader();
      const shapes = loader.parse(svgStr).paths.flatMap(p => SVGLoader.createShapes(p));
      geoCache.set(id, shapes);
    });
  });
}
