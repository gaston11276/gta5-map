import type { Card } from '@/types/card';
import type { InfoSelection } from '@/types/info';
import { CARDS } from '@/constants/cards';
import { CHAR_PORTRAITS } from '@/constants/portraits';
import { WEAPON_IMAGES } from '@/constants/weaponImages';
import RichCard from './RichCard';

function fallbackCard({ section, group, name, note }: InfoSelection): Card {
  const blocks: Card = [
    {
      kind: 'header',
      tag: `${section} › ${group}`,
      title: name,
      subtitle: note || undefined,
      portraitKey: CHAR_PORTRAITS[name] ? name : undefined,
      icon: CHAR_PORTRAITS[name] ? undefined : section === 'Weapons' ? '🔫' : '📌',
    },
  ];
  if (WEAPON_IMAGES[name]) {
    blocks.push({ kind: 'imageGrid', images: [{ src: WEAPON_IMAGES[name], caption: name }] });
  }
  blocks.push({
    kind: 'prose',
    callout: true,
    text: '📝 Full card for this entry coming soon.',
  });
  return blocks;
}

export default function InfoEntryCard({ selection }: { selection: InfoSelection }) {
  const blocks = CARDS[selection.name] ?? fallbackCard(selection);
  return <RichCard blocks={blocks} />;
}
