import type { Card } from '@/types/card';
import HeaderBlock from './blocks/HeaderBlock';
import StatGridBlock from './blocks/StatGridBlock';
import CrewBlock from './blocks/CrewBlock';
import StepsBlock from './blocks/StepsBlock';
import ProseBlock from './blocks/ProseBlock';
import ImageGridBlock from './blocks/ImageGridBlock';
import KeyValueBlock from './blocks/KeyValueBlock';
import s from './blocks/blocks.module.css';

/** Renders a structured card (CardBlock[]) into the right panel. */
export default function RichCard({ blocks }: { blocks: Card }) {
  return (
    <div className={s.card}>
      <div className={s.shell}>
        {blocks.map((b, i) => {
          switch (b.kind) {
            case 'header':
              return <HeaderBlock key={i} {...b} />;
            case 'statGrid':
              return <StatGridBlock key={i} {...b} />;
            case 'crew':
              return <CrewBlock key={i} {...b} />;
            case 'steps':
              return <StepsBlock key={i} {...b} />;
            case 'prose':
              return <ProseBlock key={i} {...b} />;
            case 'imageGrid':
              return <ImageGridBlock key={i} {...b} />;
            case 'keyValue':
              return <KeyValueBlock key={i} {...b} />;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}
