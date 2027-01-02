import Ionicons from '@expo/vector-icons/Ionicons';
import { memo } from 'react';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Badge, Button, Photo } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { formatPrice, type Article, type Doctor, type Service } from '../catalog/catalogModel';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

function More({ label, title, href }: { label: string; title: string; href: Href }) {
  const theme = useTheme();
  return (
    <Pressable accessibilityLabel={`${label}: ${title}`} accessibilityRole="link" onPress={() => router.push(href)} style={styles.more}>
      <Text style={[styles.bold, { color: theme.primary }]}>{label}</Text>
      <Ionicons color={theme.primary} name="arrow-forward" size={16} />
    </Pressable>
  );
}

function Count({ icon, value, label }: { icon: 'heart-outline' | 'eye-outline'; value: number | null; label?: string }) {
  const theme = useTheme();
  const { locale } = useMobileLocalization();
  return (
    <View style={styles.count}>
      <Ionicons color={theme.muted} name={icon} size={16} />
      <Text style={[styles.small, { color: theme.muted }]}>{value === null ? '—' : value.toLocaleString(locale)} {label}</Text>
    </View>
  );
}

export const ServiceSlide = memo(function ServiceSlide({ service, detailed }: { service: Service; detailed?: boolean }) {
  const theme = useTheme();
  const { t, label } = useMobileLocalization();
  return (
    <GlassSurface style={styles.card}>
      <Photo uri={service.image} name={service.title} variant="hero" />
      {service.type && <Badge>{label(service.type)}</Badge>}
      <Text style={[styles.heading, { color: theme.navy }]}>{service.title}</Text>
      <Text numberOfLines={2} style={[styles.body, styles.twoLines, { color: theme.text }]}>{service.description}</Text>
      {/* The catalog page also lists the doctor, duration and price. */}
      {detailed && (
        <>
          <Text style={[styles.small, { color: theme.muted }]}>
            {[service.doctor?.name, service.duration && `${service.duration} ${t('common.minutes')}`].filter(Boolean).join(' · ')}
          </Text>
          {service.price !== null && (
            <Text style={[styles.body, { color: theme.text }]}>
              {t('services.price')}: {formatPrice(service.price)}{service.discountPercent > 0 ? ` (−${service.discountPercent}%)` : ''}
            </Text>
          )}
        </>
      )}
      <View style={styles.row}>
        <Count icon="heart-outline" value={service.likes} label={t('home.department.likes')} />
        <Count icon="eye-outline" value={service.views} label={t('home.department.views')} />
      </View>
      <More label={t('home.department.explore')} title={service.title} href={`/service/${service.id}`} />
    </GlassSurface>
  );
});

export function DoctorSlide({ doctor, active }: { doctor: Doctor; active: boolean }) {
  const theme = useTheme();
  const { t, label } = useMobileLocalization();
  return (
    <GlassSurface style={styles.card}>
      <Pressable accessibilityLabel={doctor.name} accessibilityRole="link" onPress={() => router.push(`/doctor/${doctor.id}`)}>
        <Photo uri={doctor.image} name={doctor.name} variant="portrait" />
      </Pressable>
      {/* Like the website, only the centered portrait shows its details. */}
      <View style={[styles.details, { opacity: active ? 1 : 0 }]}>
        <Text style={[styles.small, { color: theme.primary }]}>{label(doctor.specialty)}</Text>
        <Text style={[styles.heading, { color: theme.navy }]}>{doctor.name}</Text>
        <Text style={[styles.small, { color: theme.muted }]}>{doctor.experience ?? 0} {t('home.doctor.years')}</Text>
        <Button label={t('home.doctor.book')} onPress={() => router.push(`/doctor/${doctor.id}`)} />
      </View>
    </GlassSurface>
  );
}

export const ArticleSlide = memo(function ArticleSlide({ article }: { article: Article }) {
  const theme = useTheme();
  const { t, label } = useMobileLocalization();
  return (
    <GlassSurface style={styles.card}>
      <Photo uri={article.image} name={article.title} variant="hero" />
      <View style={styles.row}>
        {article.category ? <Badge>{label(article.category)}</Badge> : <View />}
        <Count icon="heart-outline" value={article.likes} />
      </View>
      <Text style={[styles.heading, { color: theme.navy }]}>{article.title}</Text>
      <Text numberOfLines={2} style={[styles.body, styles.twoLines, { color: theme.text }]}>{article.paragraphs[0]}</Text>
      <More label={t('article.read')} title={article.title} href={`/article/${article.id}`} />
    </GlassSurface>
  );
});

// The server sends the list price and discount percent; the payable amount is its decision at checkout.
export function OfferCard({ service }: { service: Service }) {
  const theme = useTheme();
  const { t, label } = useMobileLocalization();
  return (
    <GlassSurface style={styles.card}>
      <Photo uri={service.image} name={service.title} variant="hero" />
      <View style={styles.row}>
        {service.type ? <Badge>{label(service.type)}</Badge> : <View />}
        <Text style={[styles.off, { color: theme.onPrimary, backgroundColor: theme.primary }]}>
          {service.discountPercent}% {t('offers.off')}
        </Text>
      </View>
      <Text style={[styles.heading, { color: theme.navy }]}>{service.title}</Text>
      <Text style={[styles.small, { color: theme.muted }]}>
        {[service.doctor?.name, service.duration && `${service.duration} ${t('common.minutes')}`].filter(Boolean).join(' · ')}
      </Text>
      {service.price !== null && (
        <Text style={[styles.body, { color: theme.text }]}>{t('services.price')}: {formatPrice(service.price)}</Text>
      )}
      <More label={t('offers.view')} title={service.title} href={`/service/${service.id}`} />
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.sm, gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  count: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  more: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 44 },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  twoLines: { minHeight: 44 },
  bold: { fontSize: type.body, fontWeight: '700' },
  small: { fontSize: type.caption },
  details: { gap: spacing.xs },
  off: { fontSize: type.caption, fontWeight: '700', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    borderRadius: radius.control, overflow: 'hidden' },
});
