import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { TileKey } from '@/constants/map';
import type { InfoSelection } from '@/types/info';
import { LOCATIONS } from '@/constants/locations';

const DONE_KEY = 'gtav_map_done_v2';

/** All distinct location types — every layer starts visible. */
const ALL_TYPES = [...new Set(LOCATIONS.map((l) => l.type))];

interface AppState {
  /** Index into LOCATIONS, or null. Drives flyTo + the right panel. */
  selectedIndex: number | null;
  /** A selected INFO_SECTION row (Characters / Weapons / Vehicles). */
  selectedInfo: InfoSelection | null;
  rightPanelOpen: boolean;
  activeTile: TileKey;
  /** Completed location indices — persisted. */
  doneSet: Set<number>;
  /** Visible map layers, keyed by location type. */
  activeTypes: Set<string>;
  /** Expanded/collapsed state per sidebar category / info section. */
  expanded: Record<string, boolean>;
  /** Bumped whenever a fly-to is requested; FlyToController watches this. */
  flySeq: number;
  flyTarget: number | null;

  selectLocation: (index: number, fly?: boolean) => void;
  selectInfo: (info: InfoSelection) => void;
  closePanel: () => void;
  setTile: (t: TileKey) => void;
  toggleDone: (index: number) => void;
  toggleType: (type: string) => void;
  setTypes: (types: string[], on: boolean) => void;
  toggleExpanded: (key: string, value?: boolean) => void;
  setAllExpanded: (keys: string[], value: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedIndex: null,
      selectedInfo: null,
      rightPanelOpen: false,
      activeTile: 'sat',
      doneSet: new Set<number>(),
      activeTypes: new Set<string>(ALL_TYPES),
      expanded: {},
      flySeq: 0,
      flyTarget: null,

      selectLocation: (index, fly = true) =>
        set((s) => ({
          selectedIndex: index,
          selectedInfo: null,
          rightPanelOpen: true,
          flySeq: fly ? s.flySeq + 1 : s.flySeq,
          flyTarget: fly ? index : s.flyTarget,
        })),
      selectInfo: (info) =>
        set({ selectedInfo: info, selectedIndex: null, rightPanelOpen: true }),
      closePanel: () => set({ rightPanelOpen: false }),
      setTile: (t) => set({ activeTile: t }),

      toggleDone: (index) =>
        set((s) => {
          const next = new Set(s.doneSet);
          next.has(index) ? next.delete(index) : next.add(index);
          return { doneSet: next };
        }),

      toggleType: (type) =>
        set((s) => {
          const next = new Set(s.activeTypes);
          next.has(type) ? next.delete(type) : next.add(type);
          return { activeTypes: next };
        }),
      setTypes: (types, on) =>
        set((s) => {
          const next = new Set(s.activeTypes);
          types.forEach((t) => (on ? next.add(t) : next.delete(t)));
          return { activeTypes: next };
        }),

      toggleExpanded: (key, value) =>
        set((s) => ({
          expanded: { ...s.expanded, [key]: value ?? !s.expanded[key] },
        })),
      setAllExpanded: (keys, value) =>
        set((s) => {
          const expanded = { ...s.expanded };
          keys.forEach((k) => (expanded[k] = value));
          return { expanded };
        }),
    }),
    {
      name: DONE_KEY,
      // Persist only the completion set, as a bare index array under the
      // legacy key — backward compatible with existing localStorage data.
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          const raw = localStorage.getItem(name);
          if (raw == null) return null;
          let arr: number[] = [];
          try {
            arr = JSON.parse(raw);
          } catch {
            arr = [];
          }
          return JSON.stringify({ state: { doneSet: arr }, version: 0 });
        },
        setItem: (name, value) => {
          try {
            const parsed = JSON.parse(value);
            const arr: number[] = parsed?.state?.doneSet ?? [];
            localStorage.setItem(name, JSON.stringify(arr));
          } catch {
            /* ignore */
          }
        },
        removeItem: (name) => localStorage.removeItem(name),
      })),
      // Serialise the Set to an array before JSON.stringify sees it.
      partialize: (s) => ({ doneSet: [...s.doneSet] }) as unknown as Partial<AppState>,
      merge: (persisted, current) => {
        const p = persisted as { doneSet?: number[] } | undefined;
        return { ...current, doneSet: new Set(p?.doneSet ?? []) };
      },
    }
  )
);
