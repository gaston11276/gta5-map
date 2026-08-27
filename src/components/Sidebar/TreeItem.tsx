import clsx from 'clsx';
import type { Location } from '@/types/location';
import { useAppStore } from '@/stores/useAppStore';
import s from './Sidebar.module.css';

interface Props {
  loc: Location;
  index: number;
  color: string;
}

export default function TreeItem({ loc, index, color }: Props) {
  const active = useAppStore((st) => st.selectedIndex === index);
  const done = useAppStore((st) => st.doneSet.has(index));
  const selectLocation = useAppStore((st) => st.selectLocation);
  const toggleDone = useAppStore((st) => st.toggleDone);

  return (
    <div
      className={clsx(s.item, active && s.active, done && s.done)}
      data-idx={index}
      onClick={() => selectLocation(index)}
    >
      <div className={s.itemDot} style={{ background: color }} />
      <span className={s.itemName}>{loc.title}</span>
      <div
        className={clsx(s.itemDone, done && s.checked)}
        onClick={(e) => {
          e.stopPropagation();
          toggleDone(index);
        }}
      >
        {done ? '✓' : ''}
      </div>
    </div>
  );
}
