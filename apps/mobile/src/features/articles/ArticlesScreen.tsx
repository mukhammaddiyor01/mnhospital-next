import type { ReactNode } from 'react';
import { router } from 'expo-router';
import { CatalogList, TileCard } from '../../ui/components';
import type { CatalogFilter } from '../catalog/catalogModel';
import { FilterHeader } from '../catalog/FilterHeader';
import { useCatalogList } from '../catalog/useCatalog';
import { useListFilter } from '../catalog/useListFilter';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

export function ArticlesScreen() {
  const state = useListFilter();
  const { t } = useMobileLocalization();
  const header = <FilterHeader kind="articles" placeholder={t('search.articles')} state={state} />;
  return <Results key={state.key} filter={state.filter} header={header} />;
}

function Results({ filter, header }: { filter: CatalogFilter; header: ReactNode }) {
  const list = useCatalogList('articles', filter);
  const { t, label } = useMobileLocalization();
  return (
    <CatalogList
      header={header}
      columns={2}
      label={t('articles.listLabel')}
      list={list}
      renderCard={(article) => (
        <TileCard
          eyebrow={label(article.category)}
          footnote={article.paragraphs[0] ?? null}
          onPress={() => router.push(`/article/${article.id}`)}
          title={article.title}
          uri={article.image}
        />
      )}
    />
  );
}
