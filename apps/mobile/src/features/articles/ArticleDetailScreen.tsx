import { useLocalSearchParams } from 'expo-router';
import { Badge, Body, DetailPage, Photo, StateView, Title } from '../../ui/components';
import { formatByline } from '../catalog/catalogModel';
import { useCatalogItem } from '../catalog/useCatalog';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

export function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { item, error, retry } = useCatalogItem('articles', id);
  const { t, label, locale } = useMobileLocalization();

  if (!item) {
    return <DetailPage title={t('detail.article')}><StateView loading={!error} error={error} onRetry={retry} /></DetailPage>;
  }

  const byline = formatByline(item.author, item.createdAt, locale);
  return (
    <DetailPage title={t('detail.article')}>
      <Photo uri={item.image} name={item.title} variant="hero" />
      {item.category && <Badge>{label(item.category)}</Badge>}
      <Title>{item.title}</Title>
      {byline ? <Body muted>{byline}</Body> : null}
      {item.paragraphs.map((paragraph, index) => <Body key={index}>{paragraph}</Body>)}
    </DetailPage>
  );
}
