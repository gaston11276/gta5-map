# GTA V – San Andreas Interactive Map

A fully client-side interactive map for GTA V, built with **React + TypeScript + Vite** on
[Leaflet](https://leafletjs.com/) / [react-leaflet](https://react-leaflet.js.org/) and the
fan-made `gta5-map.github.io` satellite / road tile set.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # tsc + vite build → dist/
npm run preview    # serve the production build
npm run type-check # tsc --noEmit
npm run lint
```

## What's here

- 🗺 Satellite / road tile modes, San Andreas bounds locked
- 🧭 Sidebar category tree — 240+ locations (story & heist missions, Strangers & Freaks,
  assassinations, collectibles, properties, landmarks) grouped by `CAT_GROUPS`
- 📇 Characters / Weapons / Vehicles reference lists (`INFO_SECTIONS`)
- 🔍 Real-time search over title / type / description / character
- ☑️ Completion tracker, persisted to `localStorage` (`gtav_map_done_v2`)
- 📌 Click any entry → map flies to it and a detail card opens in the right panel
- 🃏 Rich cards as structured data (`CardBlock[]`), rendered by `RichCard` — no HTML strings

Map markers are intentionally disabled (sidebar-only navigation); `MarkersLayer` is a
scaffold for bringing them back.

## Layout

```
src/
  main.tsx App.tsx
  styles/         tokens.css (design tokens), global.css (+ Leaflet overrides)
  constants/      locations, categories, colors, cards, infoSections, portraits, map, …
  stores/         useAppStore.ts (zustand; persists the completion set)
  components/      Sidebar/ · Map/ · RightPanel/ (+ RightPanel/blocks/)
  hooks/ utils/ types/
legacy/index.monolith.html   the previous single-file app, kept as the behavioural spec
scripts/                     one-shot data extractors used for the port
```

## Adding a location

Append to `LOCATIONS` in `src/constants/locations.ts`:

```ts
{ type: 'Easter Egg', cat: 'World & Secrets', title: 'My New Location',
  lat: 67.5, lng: -118.2, char: 'F', desc: 'Short description.', imgs: [] }
```

`type` must have entries in `COLORS` / `EMOJI` / `ZOOM_FOR_TYPE` (`src/constants/colors.ts`,
`categories.ts`); `cat` must be a key in `CAT_GROUPS`. To attach a rich card, add
`CARDS['My New Location']` in `src/constants/cards.ts` as a `CardBlock[]`.

### Coordinate reference

| Location            | lat | lng  |
| ------------------- | --- | ---- |
| Los Santos downtown | 67  | −119 |
| Sandy Shores        | 75  | −107 |
| Paleto Bay          | 83  | −135 |
| Mount Chiliad peak  | 78  | −115 |
| Fort Zancudo        | 76  | −129 |
| LSIA (airport)      | 62  | −120 |
