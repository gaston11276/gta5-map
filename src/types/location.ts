/** A single annotated place on the map. Ported from the monolith `LOCS` shape. */
export interface Location {
  /** Marker category — a key in COLORS / EMOJI / ZOOM_FOR_TYPE. */
  type: string;
  /** Top-level group — a key in CAT_GROUPS. */
  cat: string;
  /** Display name. Also the lookup key into CARDS. */
  title: string;
  /** Leaflet latitude in GTA V tile space. */
  lat: number;
  /** Leaflet longitude in GTA V tile space. */
  lng: number;
  /** Playable character code(s), e.g. "M", "F/T", "M/T/F". */
  char?: string;
  /** Short description. */
  desc: string;
  /** Optional image URLs. */
  imgs: string[];
}
