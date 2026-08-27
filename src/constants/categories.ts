/* eslint-disable */
// Ported from legacy/index.monolith.html (CAT_GROUPS, ZOOM_FOR_TYPE).
export const CAT_GROUPS: Record<string, string[]> = {
  'Story': [
    'Main Mission',
    'Heist Setup',
  ],
  'Side Missions': [
    'Strangers & Freaks',
    'Assassination',
  ],
  'Collectibles': [
    'Spaceship Part',
    'Nuclear Waste',
    'Hidden Package',
    'Vehicle Spawn',
    'Epsilon Car',
    'Epsilon Tract',
  ],
  // BUG FIX: This entire group was missing. Safehouse/Property/Hospital/
  // Police Station/Airport were never rendered in the sidebar.
  'Properties & Services': [
    'Safehouse',
    'Property',
    'Hospital',
    'Police Station',
    'Airport',
  ],
  'World & Secrets': [
    'Landmark',
    'Easter Egg',
    'Gang Territory',
    'Activity',
  ],
};

/** How far to zoom in when flying to a location of each type. */
export const ZOOM_FOR_TYPE: Record<string, number> = {
  'Spaceship Part':     7,
  'Nuclear Waste':      7,
  'Hidden Package':     7,
  'Easter Egg':         7,
  'Epsilon Car':        7,  // BUG FIX: was missing, fell back to 6
  'Epsilon Tract':      7,  // BUG FIX: was missing, fell back to 6
  'Safehouse':          7,
  'Hospital':           7,
  'Police Station':     7,
  'Airport':            6,
  'Landmark':           5,
  'Gang Territory':     5,
  'Property':           6,
  'Activity':           6,
  'Main Mission':       6,
  'Heist Setup':        6,
  'Strangers & Freaks': 6,
  'Assassination':      6,
  'Vehicle Spawn':      7,  // BUG FIX: was missing, fell back to 6
};

export const DEFAULT_ZOOM = 6;
