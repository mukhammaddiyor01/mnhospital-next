import { CatalogList } from '../../ui/components';
import type { CatalogFilter } from '../catalog/catalogModel';
import { FilterHeader } from '../catalog/FilterHeader';
import { useCatalogList } from '../catalog/useCatalog';
import { useListFilter } from '../catalog/useListFilter';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { DoctorCard } from './DoctorCard';

export function DoctorsScreen() {
  const state = useListFilter();
  const { t } = useMobileLocalization();
  return (
    <>
      <FilterHeader kind="doctors" placeholder={t('search.doctors')} state={state} />
      <Results key={state.key} filter={state.filter} />
    </>
  );
}

function Results({ filter }: { filter: CatalogFilter }) {
  const list = useCatalogList('doctors', filter);
  const { t } = useMobileLocalization();
  return <CatalogList label={t('doctors.listLabel')} list={list} renderCard={(item) => <DoctorCard doctor={item} />} />;
}
