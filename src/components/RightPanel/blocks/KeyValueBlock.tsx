import type { CardBlock } from '@/types/card';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'keyValue' }>;

export default function KeyValueBlock({ title, rows }: Props) {
  return (
    <div className={s.section}>
      {title && <div className={s.sectionLabel}>{title}</div>}
      <div className={s.kv}>
        {rows.map((r, i) => (
          <div key={i} className={s.kvRow}>
            <span className={s.kvKey}>{r.k}</span>
            <span className={s.kvVal}>{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
