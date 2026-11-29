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
import { DoctorCard } from './DoctorCard';

export function DoctorsScreen() {
  const state = useListFilter();
  const { t } = useMobileLocalization();
  const header = (
    <View style={styles.header}>
      <PageHero eyebrow={t('doctors.eyebrow')} title={`${t('doctors.hero1')} ${t('doctors.hero2')}`} intro={t('doctors.intro')} />
      <SectionHeader title={t('doctors.find')} />
      <FilterHeader kind="doctors" placeholder={t('search.doctors')} state={state} />
    </View>
  );
  return <Results key={state.key} filter={state.filter} header={header} />;
}

function Results({ filter, header }: { filter: CatalogFilter; header: ReactNode }) {
  const list = useCatalogList('doctors', filter);
  const { t } = useMobileLocalization();
  return <CatalogList header={header} label={t('doctors.listLabel')} list={list} renderCard={(item) => <DoctorCard doctor={item} />} />;
}

const styles = StyleSheet.create({ header: { gap: spacing.sm } });
