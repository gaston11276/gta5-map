import { CAT_GROUPS } from '@/constants/categories';
import { INFO_SECTIONS } from '@/constants/infoSections';
import { LOCATIONS } from '@/constants/locations';
import { useAppStore } from '@/stores/useAppStore';
import s from './Sidebar.module.css';

const ALL_KEYS = [...Object.keys(CAT_GROUPS), ...Object.keys(INFO_SECTIONS)];

export default function ProgressBar() {
  const done = useAppStore((st) => st.doneSet.size);
  const setAllExpanded = useAppStore((st) => st.setAllExpanded);
  const total = LOCATIONS.length;
  const pct = total ? (done / total) * 100 : 0;

  return (
    <div className={s.progress}>
      <div className={s.progRow}>
        <span className={s.progLabel}>📋 Completion</span>
        <span className={s.progCount}>
          {done} / {total}
        </span>
      </div>
      <div className={s.progTrack}>
        <div className={s.progFill} style={{ width: `${pct}%` }} />
      </div>
      <div className={s.progActions}>
        <button
          type="button"
          className={s.progBtn}
          onClick={() => setAllExpanded(ALL_KEYS, true)}
        >
          ▼ Expand All
        </button>
        <button
          type="button"
          className={s.progBtn}
          onClick={() => setAllExpanded(ALL_KEYS, false)}
        >
          ▶ Collapse All
        </button>
      </div>
    </div>
  );
}
