import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { PageHero } from '../../ui/PageHero';
import { CatalogList, SectionHeader } from '../../ui/components';
import type { CatalogFilter } from '../catalog/catalogModel';
import { FilterHeader } from '../catalog/FilterHeader';
import { useCatalogList } from '../catalog/useCatalog';
import { useListFilter } from '../catalog/useListFilter';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { ServiceSlide } from '../home/HomeCards';

export function ServicesScreen() {
  const state = useListFilter();
  const { t } = useMobileLocalization();
  const header = (
    <View style={styles.header}>
      <PageHero eyebrow={t('services.eyebrow')} title={`${t('services.hero1')} ${t('services.hero2')}`} intro={t('services.intro')} />
      <SectionHeader title={t('tabs.services')} />
      <FilterHeader kind="services" placeholder={t('search.services')} state={state} />
    </View>
  );
  return <Results key={state.key} filter={state.filter} header={header} />;
}

function Results({ filter, header }: { filter: CatalogFilter; header: ReactNode }) {
  const list = useCatalogList('services', filter);
  const { t } = useMobileLocalization();
  return (
    <CatalogList
      header={header}
      label={t('services.listLabel')}
      list={list}
      renderCard={(item) => <ServiceSlide detailed service={item} />}
    />
  );
}

const styles = StyleSheet.create({ header: { gap: spacing.sm } });
