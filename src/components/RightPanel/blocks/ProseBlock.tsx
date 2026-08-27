import type { CardBlock } from '@/types/card';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'prose' }>;

export default function ProseBlock({ title, text, callout }: Props) {
  return (
    <div className={s.section}>
      {title && <div className={s.sectionLabel}>{title}</div>}
      {callout ? <div className={s.callout}>{text}</div> : <p className={s.prose}>{text}</p>}
    </div>
  );
}
