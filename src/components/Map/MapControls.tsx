import clsx from 'clsx';
import type { TileKey } from '@/constants/map';
import { useAppStore } from '@/stores/useAppStore';
import styles from './Map.module.css';

const TILES: { key: TileKey; label: string }[] = [
  { key: 'sat', label: '🛰 Satellite' },
  { key: 'road', label: '🛣 Road' },
];

export default function MapControls() {
  const activeTile = useAppStore((s) => s.activeTile);
  const setTile = useAppStore((s) => s.setTile);

  return (
    <div className={styles.controls}>
      {TILES.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className={clsx(styles.btn, activeTile === key && styles.active)}
          onClick={() => setTile(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
