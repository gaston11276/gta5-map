import type { CardBlock } from '@/types/card';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'statGrid' }>;

export default function StatGridBlock({ items }: Props) {
  return (
    <div className={s.section}>
      <div className={s.stats} style={{ gridTemplateColumns: `repeat(${Math.min(items.length, 4)}, 1fr)` }}>
        {items.map((it, i) => (
          <div key={i} className={s.stat}>
            <div className={s.statLabel}>{it.label}</div>
            <div className={s.statValue} style={it.color ? { color: it.color } : undefined}>
              {it.value}
            </div>
            {it.sub && <div className={s.statSub}>{it.sub}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
