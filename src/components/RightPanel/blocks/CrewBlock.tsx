import type { CardBlock } from '@/types/card';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'crew' }> & { label?: string };

export default function CrewBlock({ members, label = 'Crew' }: Props) {
  return (
    <div className={s.section}>
      <div className={s.sectionLabel}>{label}</div>
      <div className={s.crew}>
        {members.map((m, i) => (
          <div key={i} className={s.crewRow}>
            <div className={s.avatar} style={m.color ? { background: m.color } : undefined}>
              {m.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className={s.crewName}>{m.name}</div>
              {m.role && <div className={s.crewRole}>{m.role}</div>}
            </div>
            {m.badge && <span className={s.badge}>{m.badge}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
