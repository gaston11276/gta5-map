/**
 * Structured card content. Each rich card in `CARDS` is an ordered list of
 * blocks, rendered by `RichCard` → `blocks/*Block`. Replaces the monolith's
 * hand-written HTML-string cards.
 */
export type CardBlock =
  | {
      kind: 'header';
      tag: string;
      chapter?: string;
      title: string;
      subtitle?: string;
      /** Emoji shown in the header chip. */
      icon?: string;
      /** Key into CHAR_PORTRAITS for a portrait image. */
      portraitKey?: string;
      /** Hex accent colour; defaults to the brand accent. */
      accent?: string;
    }
  | {
      kind: 'statGrid';
      items: { label: string; value: string; sub?: string; color?: string }[];
    }
  | {
      kind: 'crew';
      members: { initials: string; name: string; role: string; badge?: string; color?: string }[];
    }
  | {
      kind: 'steps';
      title: string;
      /** 'numbered' = accent circles with an index; 'timeline' = connected dots. */
      variant?: 'numbered' | 'timeline';
      steps: string[];
    }
  | { kind: 'prose'; title?: string; text: string; callout?: boolean }
  | { kind: 'imageGrid'; title?: string; images: { src: string; caption?: string }[] }
  | { kind: 'keyValue'; title?: string; rows: { k: string; v: string }[] };

export type Card = CardBlock[];
