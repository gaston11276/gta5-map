import { useEffect } from 'react';
import MapView from '@/components/Map/MapView';
import RightPanel from '@/components/RightPanel/RightPanel';
import Sidebar from '@/components/Sidebar/Sidebar';
import { LOCATIONS } from '@/constants/locations';
import { useAppStore } from '@/stores/useAppStore';
import styles from './App.module.css';

const PALETO_INDEX = LOCATIONS.findIndex((l) => l.title === 'The Paleto Score');

export default function App() {
  const selectLocation = useAppStore((s) => s.selectLocation);

  // Auto-open "The Paleto Score" shortly after load (monolith behaviour).
  useEffect(() => {
    if (PALETO_INDEX < 0) return;
    // Open the panel without flying — matches the monolith's openRightPanel().
    const t = setTimeout(() => selectLocation(PALETO_INDEX, false), 300);
    return () => clearTimeout(t);
  }, [selectLocation]);

  return (
    <div className={styles.app}>
      <Sidebar />
      <MapView />
      <RightPanel />
    </div>
  );
}
