// One-shot extractor: slices data literals out of legacy/index.monolith.html
// and writes typed TS modules into src/constants/.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Users/johan/source/repos/gta5-map';
const mono = fs.readFileSync(path.join(ROOT, 'legacy/index.monolith.html'), 'utf8').split(/\r?\n/);

// slice is 1-indexed inclusive
const slice = (a, b) => mono.slice(a - 1, b).join('\n');

const out = (rel, content) => {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content.replace(/\s+$/, '') + '\n', 'utf8');
  console.log('wrote', rel, '(' + content.split('\n').length + ' lines)');
};

// ---- locations.ts ----
let locs = slice(228, 488); // const LOCS = [ ... ];
locs = locs.replace(/^const LOCS = \[/, 'export const LOCATIONS: Location[] = [');
out(
  'src/constants/locations.ts',
  `import type { Location } from '@types/location';\n\n/* eslint-disable */\n// Ported verbatim from legacy/index.monolith.html (LOCS array).\n${locs}\n`
);

// ---- categories.ts ----
let catGroups = slice(502, 534).replace(/^const CAT_GROUPS = \{/, 'export const CAT_GROUPS: Record<string, string[]> = {');
let zoom = slice(537, 557).replace(/^const ZOOM_FOR_TYPE = \{/, 'export const ZOOM_FOR_TYPE: Record<string, number> = {');
out(
  'src/constants/categories.ts',
  `/* eslint-disable */\n// Ported from legacy/index.monolith.html (CAT_GROUPS, ZOOM_FOR_TYPE).\n${catGroups}\n\n/** How far to zoom in when flying to a location of each type. */\n${zoom}\n\nexport const DEFAULT_ZOOM = 6;\n`
);

// ---- colors.ts ----
let colors = slice(568, 588).replace(/^const COLORS = \{/, 'export const COLORS: Record<string, string> = {');
let emoji = slice(591, 611).replace(/^const EMOJI = \{/, 'export const EMOJI: Record<string, string> = {');
let charColors = slice(618, 638).replace(/^const CHAR_COLORS = \{/, 'export const CHAR_COLORS: Record<string, string> = {');
out(
  'src/constants/colors.ts',
  `import type { Location } from '@types/location';\n/* eslint-disable */\n// Ported from legacy/index.monolith.html (COLORS, EMOJI, CHAR_COLORS).\n${colors}\n\n${emoji}\n\n${charColors}\n\n/**\n * Best representative colour for a location: character colour wins for\n * missions, then type colour, then a neutral grey.\n */\nexport function getMissionColor(loc: Pick<Location, 'type' | 'char'>): string {\n  if (loc.char && CHAR_COLORS[loc.char]) return CHAR_COLORS[loc.char];\n  return COLORS[loc.type] || '#aaaaaa';\n}\n`
);

// ---- infoSections.ts ----
let info = slice(1351, 1817).replace(/^const INFO_SECTIONS = \{/, 'export const INFO_SECTIONS: Record<string, InfoSection> = {');
out(
  'src/constants/infoSections.ts',
  `import type { InfoSection } from '@types/info';\n/* eslint-disable */\n// Ported verbatim from legacy/index.monolith.html (INFO_SECTIONS).\n${info}\n`
);

console.log('done');
