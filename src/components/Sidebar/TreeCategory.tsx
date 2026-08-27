import clsx from 'clsx';
import { COLORS, EMOJI } from '@/constants/colors';
import { ITEM_ROW_CAP, LOC_BY_TYPE } from '@/constants/derived';
import { useAppStore } from '@/stores/useAppStore';
import TreeItem from './TreeItem';
import s from './Sidebar.module.css';

interface Props {
  group: string;
  types: string[];
}

export default function TreeCategory({ group, types }: Props) {
  const expanded = useAppStore((st) => st.expanded[group]);
  const activeTypes = useAppStore((st) => st.activeTypes);
  const toggleExpanded = useAppStore((st) => st.toggleExpanded);
  const toggleType = useAppStore((st) => st.toggleType);
  const setTypes = useAppStore((st) => st.setTypes);

  const open = expanded !== false; // default open, like the monolith
  const total = types.reduce((n, t) => n + (LOC_BY_TYPE[t]?.length ?? 0), 0);
  const allOn = types.every((t) => activeTypes.has(t));

  return (
    <div className={s.cat}>
      <div className={s.catHeader} onClick={() => toggleExpanded(group)}>
        <div
          className={clsx(s.check, allOn && s.checked)}
          style={{ color: 'var(--accent)' }}
          onClick={(e) => {
            e.stopPropagation();
            setTypes(types, !allOn);
          }}
        >
          {allOn ? '✓' : ''}
        </div>
        <span>
          {group} <span className={s.catCount}>{total}</span>
        </span>
        <span className={clsx(s.catArrow, open && s.open)}>▶</span>
      </div>

      {open && (
        <div className={s.items}>
          {types.map((type) => {
            const color = COLORS[type] || '#aaaaaa';
            const rows = LOC_BY_TYPE[type] ?? [];
            const on = activeTypes.has(type);
            return (
              <div key={type}>
                <div className={s.typeRow}>
                  <div
                    className={s.typeCheck}
                    style={{ border: `1.5px solid ${color}`, background: on ? color : 'transparent' }}
                    onClick={() => toggleType(type)}
                  >
                    {on ? '✓' : ''}
                  </div>
                  <div className={s.typeLabel}>
                    <span className={s.typeDot} style={{ background: color }} />
                    <span>
                      {EMOJI[type] || ''} {type}
                    </span>
                  </div>
                  <span className={s.typeCount}>{rows.length}</span>
                </div>

                {rows.length > 0 &&
                  rows.length <= ITEM_ROW_CAP &&
                  rows.map(({ loc, index }) => (
                    <TreeItem key={index} loc={loc} index={index} color={color} />
                  ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
