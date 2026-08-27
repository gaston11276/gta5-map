import { TileLayer } from 'react-leaflet';
import { MAP_BOUNDS, MAX_ZOOM, MIN_ZOOM, TILE_ATTRIBUTION, TILE_URLS } from '@/constants/map';
import { useAppStore } from '@/stores/useAppStore';

/**
 * Swaps the satellite / road tile layer. `key` forces a fresh layer on change
 * (simplest reliable swap with react-leaflet).
 */
export default function TileLayers() {
  const activeTile = useAppStore((s) => s.activeTile);
  return (
    <TileLayer
      key={activeTile}
      url={TILE_URLS[activeTile]}
      tileSize={256}
      minZoom={MIN_ZOOM}
      maxZoom={MAX_ZOOM}
      noWrap
      bounds={MAP_BOUNDS as [[number, number], [number, number]]}
      attribution={TILE_ATTRIBUTION}
    />
  );
}
