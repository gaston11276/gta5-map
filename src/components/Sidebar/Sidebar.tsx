import CategoryTree from './CategoryTree';
import ProgressBar from './ProgressBar';
import SearchBox from './SearchBox';
import s from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={s.sidebar}>
      <div className={s.header}>
        <div className={s.logo}>
          <span className={s.mark}>🗺</span>
          <h1>
            GTA V<small>San Andreas Interactive Map</small>
          </h1>
        </div>
        <SearchBox />
      </div>
      <ProgressBar />
      <CategoryTree />
    </aside>
  );
}
