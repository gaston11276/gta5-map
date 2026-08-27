import type { LatLngBoundsExpression, LatLngExpression } from 'leaflet';

/** GTA V tile-space bounds (monolith BOUNDS_SW / BOUNDS_NE). */
export const BOUNDS_SW: LatLngExpression = [54, -162];
export const BOUNDS_NE: LatLngExpression = [88, -83];
export const MAP_BOUNDS: LatLngBoundsExpression = [BOUNDS_SW, BOUNDS_NE];

export const MIN_ZOOM = 3;
export const MAX_ZOOM = 7;

/** Initial view before fitBounds settles the frame. */
export const INITIAL_CENTER: LatLngExpression = [71, -122];
export const INITIAL_ZOOM = 3;

export const TILE_BASE = 'https://gta5-map.github.io/tiles';

export const TILE_URLS = {
  sat: `${TILE_BASE}/satellite/{z}-{x}_{y}.png`,
  road: `${TILE_BASE}/road/{z}-{x}_{y}.png`,
} as const;

export type TileKey = keyof typeof TILE_URLS;

export const TILE_ATTRIBUTION = '© GTA V tiles';
