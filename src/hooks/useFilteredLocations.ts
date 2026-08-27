import { useMemo } from 'react';
import { LOCATIONS } from '@/constants/locations';
import { searchLocations, type SearchHit } from '@/utils/search';

/** Memoised search over the full location list. */
export function useFilteredLocations(query: string): SearchHit[] {
  return useMemo(() => searchLocations(LOCATIONS, query), [query]);
}
