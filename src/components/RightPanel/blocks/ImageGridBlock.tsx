import type { CardBlock } from '@/types/card';
import s from './blocks.module.css';

type Props = Extract<CardBlock, { kind: 'imageGrid' }>;

export default function ImageGridBlock({ title, images }: Props) {
  return (
    <div className={s.section}>
      {title && <div className={s.sectionLabel}>{title}</div>}
      <div className={s.imgGrid}>
        {images.map((img, i) => (
          <div key={i} className={s.imgCell}>
            <img
              src={img.src}
              alt={img.caption ?? ''}
              loading="lazy"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            {img.caption && <div className={s.imgCaption}>{img.caption}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
