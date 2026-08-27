import { useState } from 'react';
import type { CardBlock } from '@/types/card';
import { CHAR_PORTRAITS } from '@/constants/portraits';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'header' }>;

export default function HeaderBlock({ tag, chapter, title, subtitle, icon, portraitKey, accent }: Props) {
  const [imgOk, setImgOk] = useState(true);
  const color = accent || 'var(--accent)';
  const portrait = portraitKey ? CHAR_PORTRAITS[portraitKey] : undefined;

  return (
    <div className={s.header}>
      {portrait ? (
        <div className={s.portrait} style={{ borderColor: `${color}66` }}>
          {imgOk ? (
            <img src={portrait} alt={title} onError={() => setImgOk(false)} />
          ) : (
            <div className={s.portraitFallback} style={{ color }}>
              {title.charAt(0)}
            </div>
          )}
        </div>
      ) : icon ? (
        <div className={s.icon}>{icon}</div>
      ) : null}

      <div className={s.headMain}>
        <div className={s.tagRow}>
          <span
            className={s.tag}
            style={{ color, background: `${color}20`, border: `0.5px solid ${color}40` }}
          >
            {tag}
          </span>
          {chapter && <span className={s.chapter}>{chapter}</span>}
        </div>
        <h2 className={s.h2}>{title}</h2>
        {subtitle && <p className={s.subtitle}>{subtitle}</p>}
      </div>
    </div>
  );
}
