import { MapContainer, ZoomControl } from 'react-leaflet';
import {
  INITIAL_CENTER,
  INITIAL_ZOOM,
  MAP_BOUNDS,
  MAX_ZOOM,
  MIN_ZOOM,
} from '@/constants/map';
import CoordsReadout from './CoordsReadout';
import FlyToController from './FlyToController';
import MapControls from './MapControls';
import MarkersLayer from './MarkersLayer';
import TileLayers from './TileLayers';
import styles from './Map.module.css';

export default function MapView() {
  return (
    <div className={styles.wrap}>
      <MapContainer
        className={styles.map}
        center={INITIAL_CENTER}
        zoom={INITIAL_ZOOM}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        maxBounds={MAP_BOUNDS}
        maxBoundsViscosity={1.0}
        zoomControl={false}
      >
        <ZoomControl position="bottomright" />
        <TileLayers />
        <MarkersLayer />
        <FlyToController />
        <CoordsReadout />
      </MapContainer>
      <MapControls />
    </div>
  );
}
