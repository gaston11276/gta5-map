import type { Location } from '@/types/location';
import { LOCATIONS } from './locations';

export interface IndexedLocation {
  loc: Location;
  index: number;
}

/** Distinct location types, in first-seen order. */
export const TYPE_LIST: string[] = [...new Set(LOCATIONS.map((l) => l.type))];

/** type -> its locations, each carrying its global index into LOCATIONS. */
export const LOC_BY_TYPE: Record<string, IndexedLocation[]> = LOCATIONS.reduce(
  (acc, loc, index) => {
    (acc[loc.type] ??= []).push({ loc, index });
    return acc;
  },
  {} as Record<string, IndexedLocation[]>
);

/** Max individual rows to render under a type (monolith cap). */
export const ITEM_ROW_CAP = 60;
