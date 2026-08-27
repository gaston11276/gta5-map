import type { Location } from '@/types/location';

export const MAX_RESULTS = 14;

export interface SearchHit {
  loc: Location;
  index: number;
}

/**
 * Case-insensitive substring match over title / type / desc / char.
 * Mirrors the monolith's search predicate and 14-result cap.
 */
export function searchLocations(all: Location[], rawQuery: string): SearchHit[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (let i = 0; i < all.length; i++) {
    const l = all[i];
    if (
      l.title.toLowerCase().includes(q) ||
      l.type.toLowerCase().includes(q) ||
      (l.desc || '').toLowerCase().includes(q) ||
      (l.char || '').toLowerCase().includes(q)
    ) {
      hits.push({ loc: l, index: i });
      if (hits.length >= MAX_RESULTS) break;
    }
  }
  return hits;
}
