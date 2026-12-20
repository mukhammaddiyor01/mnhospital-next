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
  const values: string[] = [...categories[kind]];
  if (selected && !values.includes(selected)) values.push(selected);
  return [{ value: '', label: t('filter.all') }, ...values.map((value) => ({ value, label: label(value)! }))];
}
