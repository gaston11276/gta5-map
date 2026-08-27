import michael from '@/assets/michael.svg';
import franklin from '@/assets/franklin.svg';
import trevor from '@/assets/trevor.svg';

/**
 * Character portrait images, keyed by exact character name.
 * Replaces the monolith's raw.githubusercontent.com URLs with bundled assets.
 */
export const CHAR_PORTRAITS: Record<string, string> = {
  'Michael De Santa': michael,
  'Franklin Clinton': franklin,
  'Trevor Philips': trevor,
};
