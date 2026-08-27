import clsx from 'clsx';
import { LOCATIONS } from '@/constants/locations';
import { useAppStore } from '@/stores/useAppStore';
import InfoEntryCard from './InfoEntryCard';
import LocationCard from './LocationCard';
import s from './RightPanel.module.css';

export default function RightPanel() {
  const open = useAppStore((st) => st.rightPanelOpen);
  const selectedIndex = useAppStore((st) => st.selectedIndex);
  const selectedInfo = useAppStore((st) => st.selectedInfo);
  const closePanel = useAppStore((st) => st.closePanel);

  const loc = selectedIndex != null ? LOCATIONS[selectedIndex] : null;
  const title = loc?.title ?? selectedInfo?.name ?? 'Info';

  return (
    <aside className={clsx(s.panel, !open && s.hidden)}>
      <div className={s.header}>
        <span className={s.title}>{title}</span>
        <button type="button" className={s.close} onClick={closePanel} aria-label="Close">
          ✕
        </button>
      </div>
      <div className={s.body}>
        {loc && <LocationCard loc={loc} />}
        {!loc && selectedInfo && <InfoEntryCard selection={selectedInfo} />}
      </div>
    </aside>
  );
}
