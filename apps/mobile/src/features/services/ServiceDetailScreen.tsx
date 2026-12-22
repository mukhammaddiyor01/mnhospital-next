import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import {
  Badge, Body, Button, Card, CardText, Chips, DetailPage, Photo, SectionHeader, StateView, Title,
} from '../../ui/components';
import { Comments } from '../social/Comments';
import { LikeFollow } from '../social/LikeFollow';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { formatPrice } from '../catalog/catalogModel';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { useServiceDetailViewModel } from './useServiceDetailViewModel';

export function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ServiceDetailContent key={id} id={id} />;
}

function ServiceDetailContent({ id }: { id: string }) {
  const { item, error, retry, related, tab, setTab } = useServiceDetailViewModel(id);
  const { t, label } = useMobileLocalization();
  const theme = useTheme();

  if (!item) {
    return <DetailPage title={t('detail.service')}><StateView loading={!error} error={error} onRetry={retry} /></DetailPage>;
  }

  const { doctor } = item;
  return (
    <DetailPage
      footer={<Button label={t('nav.book')} onPress={() => router.navigate({ pathname: '/appointments', params: { service: item.id, doctor: '' } })} />}
      title={t('detail.service')}
    >
      <Photo uri={item.image} name={item.title} variant="hero" />
      {item.type && <Badge>{label(item.type)}</Badge>}
      <View style={styles.heading}>
        <View style={styles.name}><Title>{item.title}</Title></View>
        {item.price !== null && <Text style={[styles.price, { color: theme.primary }]}>{formatPrice(item.price)}</Text>}
      </View>
      <Chips
        onSelect={setTab}
        options={[
          { value: 'overview', label: t('detail.overview') },
          ...(doctor ? [{ value: 'doctor', label: t('detail.doctor') }] : []),
        ]}
        selected={tab}
      />
      {tab === 'overview' || !doctor ? (
        <>
          {item.duration && <Body>{t('services.duration')}: {item.duration} {t('common.minutes')}</Body>}
          {item.discountPercent > 0 && <Body>{t('services.discount')}: {item.discountPercent}%</Body>}
          {item.description && <Body muted>{item.description}</Body>}
        </>
      ) : (
        <Card onPress={() => router.push(`/doctor/${doctor.id}`)}>
          <CardText title={doctor.name} lines={[label(doctor.specialty)]} />
        </Card>
      )}
      <GlassSurface style={styles.aside}>
        <Badge>{t('serviceDetail.asideKicker')}</Badge>
        <Title>{t('serviceDetail.asideTitle')}</Title>
        <Body>{t('serviceDetail.asideIntro')}</Body>
        <Button label={t('footer.findDoctor')} onPress={() => router.navigate('/doctors')} />
      </GlassSurface>
      <LikeFollow kind="service" id={item.id} />
      <Comments key={item.id} kind="service" id={item.id} />
      {related.length > 0 && <SectionHeader title={t('detail.related')} />}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.related}>
        {related.map((service) => (
          <Pressable
            accessibilityLabel={service.title}
            accessibilityRole="link"
            key={service.id}
            onPress={() => router.push(`/service/${service.id}`)}
          >
            <Photo uri={service.image} name={service.title} variant="thumb" />
          </Pressable>
        ))}
      </ScrollView>
    </DetailPage>
  );
}

const styles = StyleSheet.create({
  aside: { padding: spacing.md, gap: spacing.sm },
  heading: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  name: { flex: 1 },
  price: { fontSize: type.heading, fontWeight: '700' },
  related: { gap: spacing.sm },
});
