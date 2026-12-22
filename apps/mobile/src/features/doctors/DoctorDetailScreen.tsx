import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Badge, Body, Button, DetailPage, Photo, SectionHeader, StateView, Title } from '../../ui/components';
import { Comments } from '../social/Comments';
import { LikeFollow } from '../social/LikeFollow';
import { GlassSurface } from '../../ui/glass';
import { PageHero } from '../../ui/PageHero';
import { useTheme } from '../../ui/theme';
import { useCatalogItem, useCatalogList } from '../catalog/useCatalog';
import { MessageDoctor } from '../records/MessageDoctor';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { ServiceCard } from '../services/ServiceCard';

export function DoctorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <DoctorDetailContent key={id} id={id} />;
}

function DoctorDetailContent({ id }: { id: string }) {
  const { item, error, retry } = useCatalogItem('doctors', id);
  const services = useCatalogList('services', { doctorId: id });
  const { t, label, locale } = useMobileLocalization();
  const theme = useTheme();

  if (!item) {
    return <DetailPage title={t('detail.doctor')}><StateView loading={!error} error={error} onRetry={retry} /></DetailPage>;
  }

  const number = (value: number | null) => (value === null ? '—' : value.toLocaleString(locale));
  const facts = [
    { name: t('doctors.detail.experience'), value: number(item.experience) },
    { name: t('doctors.detail.patients'), value: number(item.patients) },
    { name: t('doctors.detail.rating'), value: item.rating === null ? '—' : item.rating.toFixed(1) },
    { name: t('follow.followers'), value: number(item.followers) },
    { name: t('follow.following'), value: number(item.followings) },
  ];

  return (
    <DetailPage title={t('detail.doctor')}>
      <PageHero eyebrow={t('doctors.detail.kicker')} title={item.name} intro={item.description ?? t('doctors.detail.heroFallback')} />
      <GlassSurface style={styles.card}>
        <Photo uri={item.image} name={item.name} variant="portrait" />
        {item.specialty && <Badge>{label(item.specialty)}</Badge>}
        <Title>{item.name}</Title>
        {item.address && <Body>{t('doctors.address')}: {item.address}</Body>}
        <View style={styles.facts}>
          {facts.map((fact) => (
            <View accessible key={fact.name} style={styles.fact}>
              <Text style={[styles.value, { color: theme.navy }]}>{fact.value}</Text>
              <Text style={[styles.name, { color: theme.muted }]}>{fact.name}</Text>
            </View>
          ))}
        </View>
        <Button label={t('home.doctor.book')} onPress={() => router.navigate({ pathname: '/appointments', params: { doctor: item.id, service: '' } })} />
        <MessageDoctor doctorId={item.id} />
        <Button secondary label={t('doctors.detail.all')} onPress={() => router.navigate('/doctors')} />
      </GlassSurface>
      {services.items.length > 0 && <SectionHeader title={t('doctors.services')} />}
      {services.items.map((service) => <ServiceCard key={service.id} service={service} />)}
      <StateView loading={services.loading} error={services.error} onRetry={services.retry} />
      <LikeFollow kind="doctor" id={item.id} />
      <Comments key={item.id} kind="doctor" id={item.id} />
    </DetailPage>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.sm, gap: spacing.sm },
  facts: { flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.md },
  fact: { width: '33%', gap: spacing.xs },
  value: { fontSize: type.heading, fontWeight: '700' },
  name: { fontSize: type.caption },
});
