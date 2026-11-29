import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { PageHero } from '../../ui/PageHero';
import { CatalogList, SectionHeader } from '../../ui/components';
import type { CatalogFilter } from '../catalog/catalogModel';
import { FilterHeader } from '../catalog/FilterHeader';
import { useCatalogList } from '../catalog/useCatalog';
import { useListFilter } from '../catalog/useListFilter';
import { ArticleSlide } from '../home/HomeCards';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

export function ArticlesScreen() {
  const state = useListFilter();
  const { t } = useMobileLocalization();
  const header = (
    <View style={styles.header}>
      <PageHero eyebrow={t('articles.journal')} title={t('articles.hero')} intro={t('articles.intro')} />
      <SectionHeader title={t('articles.latest')} />
      <FilterHeader kind="articles" placeholder={t('search.articles')} state={state} />
    </View>
  );
  return <Results key={state.key} filter={state.filter} header={header} />;
}

function Results({ filter, header }: { filter: CatalogFilter; header: ReactNode }) {
  const list = useCatalogList('articles', filter);
  const { t } = useMobileLocalization();
  return (
    <CatalogList
      header={header}
      label={t('articles.listLabel')}
      list={list}
      renderCard={(article) => <ArticleSlide article={article} />}
    />
  );
}

const styles = StyleSheet.create({ header: { gap: spacing.sm } });
