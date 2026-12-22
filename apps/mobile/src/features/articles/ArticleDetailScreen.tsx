import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { Body, Button, DetailPage, Photo, StateView } from '../../ui/components';
import { Comments } from '../social/Comments';
import { LikeFollow } from '../social/LikeFollow';
import { GlassSurface } from '../../ui/glass';
import { PageHero } from '../../ui/PageHero';
import { formatByline } from '../catalog/catalogModel';
import { useCatalogItem } from '../catalog/useCatalog';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

export function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ArticleDetailContent key={id} id={id} />;
}

function ArticleDetailContent({ id }: { id: string }) {
  const { item, error, retry } = useCatalogItem('articles', id);
  const { t, label, locale } = useMobileLocalization();

  if (!item) {
    return <DetailPage title={t('detail.article')}><StateView loading={!error} error={error} onRetry={retry} /></DetailPage>;
  }

  const byline = formatByline(item.author, item.createdAt, locale);
  return (
    <DetailPage title={t('detail.article')}>
      <Button secondary label={t('articles.all')} onPress={() => router.navigate('/articles')} />
      <PageHero eyebrow={label(item.category) ?? t('articles.journal')} title={item.title} intro={t('articles.journal')} />
      <Photo uri={item.image} name={item.title} variant="hero" />
      <Body muted>{[byline, item.likes === null ? null : `${item.likes} ${t('articles.likes')}`].filter(Boolean).join(' · ')}</Body>
      <GlassSurface style={styles.copy}>
        {item.paragraphs.map((paragraph, index) => <Body key={index}>{paragraph}</Body>)}
      </GlassSurface>
      <LikeFollow kind="article" id={item.id} />
      <Comments key={item.id} kind="article" id={item.id} />
    </DetailPage>
  );
}

const styles = StyleSheet.create({ copy: { padding: spacing.md, gap: spacing.md } });
