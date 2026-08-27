import { useEffect, useRef, useState } from 'react';
import { COLORS } from '@/constants/colors';
import { LOCATIONS } from '@/constants/locations';
import { useFilteredLocations } from '@/hooks/useFilteredLocations';
import { useAppStore } from '@/stores/useAppStore';
import s from './Sidebar.module.css';

export default function SearchBox() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const hits = useFilteredLocations(query);

  const selectLocation = useAppStore((st) => st.selectLocation);
  const toggleExpanded = useAppStore((st) => st.toggleExpanded);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  function choose(index: number) {
    setOpen(false);
    setQuery('');
    selectLocation(index);
    const loc = LOCATIONS[index];
    toggleExpanded(loc.cat, true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document
          .querySelector(`[data-idx="${index}"]`)
          ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    });
  }

  return (
    <div className={s.searchWrap} ref={wrapRef}>
      <span className={s.searchIcon}>🔍</span>
      <input
        className={s.searchInput}
        type="search"
        placeholder="Search locations, missions, collectibles…"
        autoComplete="off"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            (e.target as HTMLInputElement).blur();
          }
        }}
      />
      {open && hits.length > 0 && (
        <div className={s.results} role="listbox">
          {hits.map(({ loc, index }) => (
            <div
              key={index}
              className={s.srItem}
              role="option"
              aria-selected={false}
              onClick={() => choose(index)}
            >
              <div className={s.srName}>{loc.title}</div>
              <div className={s.srMeta}>
                <span
                  className={s.srDot}
                  style={{ background: COLORS[loc.type] || '#aaaaaa' }}
                />
                {loc.type}
                {loc.char && <span style={{ color: '#f7c948' }}>· {loc.char}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
