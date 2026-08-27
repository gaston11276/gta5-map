import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import { MAP_BOUNDS } from '@/constants/map';
import { ZOOM_FOR_TYPE, DEFAULT_ZOOM } from '@/constants/categories';
import { LOCATIONS } from '@/constants/locations';
import { useAppStore } from '@/stores/useAppStore';

/**
 * Imperative map side-effects that mirror the monolith:
 *  - fitBounds once after first layout
 *  - flyTo the selected location
 *  - invalidateSize after the right panel opens/closes (width transition ~300ms)
 */
export default function FlyToController() {
  const map = useMap();
  const flySeq = useAppStore((s) => s.flySeq);
  const flyTarget = useAppStore((s) => s.flyTarget);
  const rightPanelOpen = useAppStore((s) => s.rightPanelOpen);
  const didFit = useRef(false);

  useEffect(() => {
    if (didFit.current) return;
    didFit.current = true;
    const t = setTimeout(() => {
      map.invalidateSize();
      map.fitBounds(MAP_BOUNDS, { padding: [8, 8] });
    }, 100);
    return () => clearTimeout(t);
  }, [map]);

  useEffect(() => {
    if (flySeq === 0 || flyTarget == null) return;
    const loc = LOCATIONS[flyTarget];
    if (!loc) return;
    map.flyTo([loc.lat, loc.lng], ZOOM_FOR_TYPE[loc.type] ?? DEFAULT_ZOOM, {
      duration: 0.8,
    });
  }, [map, flySeq, flyTarget]);

  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize({ pan: false }), 310);
    return () => clearTimeout(t);
  }, [map, rightPanelOpen]);

  return null;
}
