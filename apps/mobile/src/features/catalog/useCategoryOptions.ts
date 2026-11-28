import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { uniqueValues } from './catalogModel';
import { useCatalogList } from './useCatalog';

// shortcut: chips come from the first unfiltered page, ask the backend for a category list if values go missing.
export function useCategoryOptions<K extends 'services' | 'doctors' | 'articles'>(
  kind: K,
  selected: string,
) {
  const { items } = useCatalogList(kind);
  const { t, label } = useMobileLocalization();
  const values = uniqueValues([
    ...items.map((item) => ('type' in item ? item.type : 'specialty' in item ? item.specialty : item.category)),
    selected || null,
  ]);
  return [{ value: '', label: t('filter.all') }, ...values.map((value) => ({ value, label: label(value)! }))];
}
