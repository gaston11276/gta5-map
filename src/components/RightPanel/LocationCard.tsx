import type { Card } from '@/types/card';
import type { Location } from '@/types/location';
import { CARDS } from '@/constants/cards';
import { getMissionColor } from '@/constants/colors';
import RichCard from './RichCard';

/** Falls back to a generated card when no authored card exists for the title. */
function fallbackCard(loc: Location): Card {
  const blocks: Card = [
    {
      kind: 'header',
      tag: loc.char ? `${loc.type} · ${loc.char}` : loc.type,
      title: loc.title,
      subtitle: loc.desc || 'No description available.',
      accent: getMissionColor(loc),
    },
  ];
  if (loc.imgs.length) {
    blocks.push({ kind: 'imageGrid', images: loc.imgs.map((src) => ({ src })) });
  }
  blocks.push({
    kind: 'prose',
    callout: true,
    text: '📝 Detailed card not yet added for this location.',
  });
  return blocks;
}

export default function LocationCard({ loc }: { loc: Location }) {
  const blocks = CARDS[loc.title] ?? fallbackCard(loc);
  return <RichCard blocks={blocks} />;
}
