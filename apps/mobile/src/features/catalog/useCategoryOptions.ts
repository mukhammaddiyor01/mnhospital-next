import { ArticleCategory, DoctorSpecialty, ServiceType } from '@mnhospital/domain';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

const categories = {
  services: Object.values(ServiceType),
  doctors: Object.values(DoctorSpecialty),
  articles: Object.values(ArticleCategory),
};

export function useCategoryOptions<K extends 'services' | 'doctors' | 'articles'>(
  kind: K,
  selected: string,
) {
  const { t, label } = useMobileLocalization();
  // A filter change remounts the result list and its horizontal chips. Keep
  // the active choice beside All so it remains visible after that remount.
  const values: string[] = categories[kind].filter((value) => value !== selected);
  if (selected) values.unshift(selected);
  return [{ value: '', label: t('filter.all') }, ...values.map((value) => ({ value, label: label(value)! }))];
}
