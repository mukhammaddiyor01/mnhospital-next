import { CatalogList } from '../../ui/components';
import type { CatalogFilter } from '../catalog/catalogModel';
import { FilterHeader } from '../catalog/FilterHeader';
import { useCatalogList } from '../catalog/useCatalog';
import { useListFilter } from '../catalog/useListFilter';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { ServiceTile } from './ServiceCard';

export function ServicesScreen() {
  const state = useListFilter();
  const { t } = useMobileLocalization();
  return (
    <>
      <FilterHeader kind="services" placeholder={t('search.services')} state={state} />
      <Results key={state.key} filter={state.filter} />
    </>
  );
}

function Results({ filter }: { filter: CatalogFilter }) {
  const list = useCatalogList('services', filter);
  const { t } = useMobileLocalization();
  return (
    <CatalogList
      columns={2}
      label={t('services.listLabel')}
      list={list}
      renderCard={(item) => <ServiceTile service={item} />}
    />
  );
}
