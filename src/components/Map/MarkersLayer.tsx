/**
 * Map markers are intentionally disabled — the monolith removed all pins in
 * favour of sidebar-only navigation (commit 8a30713). This component is a
 * scaffold: wire per-type marker rendering here, gated on
 * `useAppStore(s => s.activeTypes)`, when markers are brought back.
 */
export default function MarkersLayer() {
  return null;
}
