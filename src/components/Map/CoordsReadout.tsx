import { useState } from 'react';
import { useMapEvents } from 'react-leaflet';
import styles from './Map.module.css';

/** Bottom-right live coordinate + zoom readout (monolith #coords). */
export default function CoordsReadout() {
  const [text, setText] = useState('Hover for coords');
  const map = useMapEvents({
    mousemove: (e) => {
      setText(`${e.latlng.lat.toFixed(2)}°  ${e.latlng.lng.toFixed(2)}°  Z${map.getZoom()}`);
    },
  });
  return <div className={styles.coords}>{text}</div>;
}
