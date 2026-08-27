import { CAT_GROUPS } from '@/constants/categories';
import { TYPE_LIST } from '@/constants/derived';
import { INFO_SECTIONS } from '@/constants/infoSections';
import InfoSection from './InfoSection';
import TreeCategory from './TreeCategory';
import s from './Sidebar.module.css';

export default function CategoryTree() {
  return (
    <div className={s.tree}>
      {Object.entries(CAT_GROUPS).map(([group, types]) => {
        const present = types.filter((t) => TYPE_LIST.includes(t));
        if (!present.length) return null;
        return <TreeCategory key={group} group={group} types={present} />;
      })}

      {Object.entries(INFO_SECTIONS).map(([name, section]) => (
        <InfoSection key={name} name={name} section={section} />
      ))}
    </div>
  );
}
