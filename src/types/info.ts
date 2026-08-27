/** A row in an INFO_SECTION group: either a bare name or a name with a note. */
export type InfoItem = string | { name: string; note?: string };

/** Characters / Weapons / Vehicles — static, non-map reference lists. */
export interface InfoSection {
  icon: string;
  color: string;
  groups: Record<string, InfoItem[]>;
}

/** Payload for a selected INFO_SECTION row. */
export interface InfoSelection {
  section: string;
  group: string;
  name: string;
  note: string;
}
