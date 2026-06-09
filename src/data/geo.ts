/**
 * Weltkarten-Geometrie: world-atlas (TopoJSON) → projizierte SVG-Pfade + Pin-Positionen.
 * Flache Karte (geoEquirectangular). Einmal beim Laden berechnet.
 */
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
// eslint-disable-next-line @typescript-eslint/no-var-requires
import topo from 'world-atlas/countries-110m.json';

import { GEO } from './geo-codes';

export const MAP_W = 920;
export const MAP_H = 460;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fc = feature(topo as any, (topo as any).objects.countries) as any;
const projection = geoEquirectangular().fitSize([MAP_W, MAP_H], { type: 'Sphere' });
const pathGen = geoPath(projection);

// ISO-Nummerncode → unser Team-Kürzel (erste Zuordnung gewinnt, z. B. GBR → SCO).
const isoToCode: Record<string, string> = {};
for (const code of Object.keys(GEO)) {
  const iso = GEO[code].iso;
  if (!(iso in isoToCode)) isoToCode[iso] = code;
}

export type WorldPath = { id: string; code?: string; d: string };

export const WORLD_PATHS: WorldPath[] = fc.features
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  .map((f: any): WorldPath => {
    const id = String(f.id).padStart(3, '0');
    return { id, code: isoToCode[id], d: pathGen(f) ?? '' };
  })
  .filter((p: WorldPath) => p.d.length > 0);

export function projectPoint(lon: number, lat: number): { x: number; y: number } | null {
  const p = projection([lon, lat]);
  return p ? { x: p[0], y: p[1] } : null;
}

/** Pin-Positionen für alle 48 Teams. */
export const PINS = Object.keys(GEO)
  .map((code) => {
    const pt = projectPoint(GEO[code].lon, GEO[code].lat);
    return pt ? { code, x: pt.x, y: pt.y } : null;
  })
  .filter((p): p is { code: string; x: number; y: number } => p !== null);
