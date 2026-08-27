import type { CardBlock } from '@/types/card';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'steps' }>;

export default function StepsBlock({ title, steps, variant = 'numbered' }: Props) {
  return (
    <div className={s.section}>
      <div className={s.sectionLabel}>{title}</div>
      <div className={s.steps}>
        {steps.map((text, i) => (
          <div key={i} className={s.step}>
            {variant === 'timeline' ? (
              <div className={s.timelineDot} />
            ) : (
              <div className={s.stepDot}>{i + 1}</div>
            )}
            <p className={s.stepText}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
