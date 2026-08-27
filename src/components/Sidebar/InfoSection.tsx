import clsx from 'clsx';
import type { InfoSection as InfoSectionType } from '@/types/info';
import { CARDS } from '@/constants/cards';
import { useAppStore } from '@/stores/useAppStore';
import s from './Sidebar.module.css';

/** Weapon sub-group label -> weapon-category card key. */
const WEAPON_GROUP_TO_CARD: Record<string, string> = {
  Pistols: 'Pistol',
  Shotguns: 'Shotgun',
  SMGs: 'SMG',
  'Assault Rifles': 'Assault Rifle',
  LMGs: 'LMG',
  'Sniper Rifles': 'Sniper Rifle',
  'Heavy Weapons': 'Heavy Weapon',
  Throwables: 'Thrown',
  Melee: 'Melee',
};

interface Props {
  name: string;
  section: InfoSectionType;
}

export default function InfoSection({ name, section }: Props) {
  const expanded = useAppStore((st) => st.expanded[name]);
  const toggleExpanded = useAppStore((st) => st.toggleExpanded);
  const selectInfo = useAppStore((st) => st.selectInfo);
  const open = expanded === true; // info sections start collapsed (monolith)

  const total = Object.values(section.groups).reduce((n, g) => n + g.length, 0);

  return (
    <div className={s.cat}>
      <div
        className={s.catHeader}
        style={{ borderLeft: `2px solid ${section.color}` }}
        onClick={() => toggleExpanded(name)}
      >
        <span>
          <span style={{ marginRight: 6 }}>{section.icon}</span>
          {name} <span className={s.catCount}>{total}</span>
        </span>
        <span className={clsx(s.catArrow, open && s.open)}>▶</span>
      </div>

      {open && (
        <div className={s.items}>
          {Object.entries(section.groups).map(([groupLabel, rows]) => {
            const cardKey = name === 'Weapons' ? WEAPON_GROUP_TO_CARD[groupLabel] : undefined;
            const hasCard = cardKey ? !!CARDS[cardKey] : false;
            return (
              <div key={groupLabel}>
                <div
                  className={s.subHeader}
                  style={{ color: section.color, cursor: hasCard ? 'pointer' : 'default' }}
                  onClick={() =>
                    hasCard &&
                    selectInfo({ section: name, group: groupLabel, name: cardKey!, note: '' })
                  }
                >
                  {groupLabel} ({rows.length})
                </div>
                {rows.map((item, i) => {
                  const itemName = typeof item === 'string' ? item : item.name;
                  const note = typeof item === 'string' ? '' : item.note ?? '';
                  return (
                    <div
                      key={i}
                      className={clsx(s.item, s.infoRow)}
                      onClick={() =>
                        selectInfo({ section: name, group: groupLabel, name: itemName, note })
                      }
                    >
                      <span
                        className={s.itemDot}
                        style={{ background: section.color, opacity: 0.7, width: 5, height: 5 }}
                      />
                      <span className={s.itemName} style={{ fontSize: 11 }}>
                        {itemName}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
