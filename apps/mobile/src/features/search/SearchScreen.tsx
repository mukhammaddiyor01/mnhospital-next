import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { useCatalogList } from '../catalog/useCatalog';
import { ArticleSlide, ServiceSlide } from '../home/HomeCards';
import { DoctorCard } from '../doctors/DoctorCard';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { Body, CatalogList, Chips, SearchBar, Title } from '../../ui/components';
import { Page } from '../../ui/page';
import { usePublicSearch } from './usePublicSearch';

export function SearchScreen() {
  const { t } = useMobileLocalization();
  const { query, kind, setKind, setQuery } = usePublicSearch();
  const categories = [
    { value: 'services', label: t('tabs.services') },
    { value: 'doctors', label: t('nav.doctors') },
    { value: 'articles', label: t('nav.articles') },
  ];
  // The result view remounts on category change, so keep its active chip visible.
  const visibleCategories = [
    ...categories.filter((category) => category.value === kind),
    ...categories.filter((category) => category.value !== kind),
  ];
  const header = (
    <View style={styles.header}>
      <Title>{t('search.title')}</Title>
      <SearchBar value={query} placeholder={t('search.all')} onSubmit={setQuery} />
      <Chips
        options={visibleCategories}
        selected={kind}
        onSelect={(value) => setKind(value as typeof kind)}
      />
    </View>
  );

  if (!query) {
    return <Page>{header}<Body muted>{t('search.prompt')}</Body></Page>;
  }

  // Remounting on term or category prevents an old page from appearing under a new search.
  const key = `${kind}:${query}`;
  if (kind === 'doctors') return <DoctorResults key={key} query={query} header={header} />;
  if (kind === 'articles') return <ArticleResults key={key} query={query} header={header} />;
  return <ServiceResults key={key} query={query} header={header} />;
}

type ResultsProps = { query: string; header: ReactNode };

function ServiceResults({ query, header }: ResultsProps) {
  const { t } = useMobileLocalization();
  const list = useCatalogList('services', { text: query, order: 'recommended' });
  return <CatalogList header={header} label={t('services.listLabel')} list={list} renderCard={(item) => <ServiceSlide detailed service={item} />} />;
}

function DoctorResults({ query, header }: ResultsProps) {
  const { t } = useMobileLocalization();
  const list = useCatalogList('doctors', { text: query });
  return <CatalogList header={header} label={t('doctors.listLabel')} list={list} renderCard={(item) => <DoctorCard doctor={item} />} />;
}

function ArticleResults({ query, header }: ResultsProps) {
  const { t } = useMobileLocalization();
  const list = useCatalogList('articles', { text: query });
  return <CatalogList header={header} label={t('articles.listLabel')} list={list} renderCard={(item) => <ArticleSlide article={item} />} />;
}

const styles = StyleSheet.create({ header: { gap: spacing.sm } });
