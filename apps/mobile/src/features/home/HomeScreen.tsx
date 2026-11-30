import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Carousel } from '../../ui/Carousel';
import { StateView, Title } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { Page } from '../../ui/page';
import { useTheme } from '../../ui/theme';
import { BookingGuide } from '../info/BookingGuide';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { Advertisements } from './Advertisements';
import { HeroSlider } from './HeroSlider';
import { ArticleSlide, DoctorSlide, OfferCard, ServiceSlide } from './HomeCards';
import { PromoOffers } from './PromoOffers';
import { useHomeViewModel } from './useHomeViewModel';

export function HomeScreen() {
  const { services, doctors, articles, offers } = useHomeViewModel();
  const { t } = useMobileLocalization();
  const theme = useTheme();

  const heading = (title: string, link: string, href: Href) => (
    <View style={styles.heading}>
      <Title>{title}</Title>
      <Pressable accessibilityRole="link" onPress={() => router.navigate(href)} style={styles.link}>
        <Text style={[styles.bold, { color: theme.primary }]}>{link}</Text>
        <Ionicons color={theme.primary} name="arrow-forward" size={16} />
      </Pressable>
    </View>
  );
  const state = (section: typeof services | typeof doctors | typeof articles) => (
    <>
      <StateView loading={section.loading && !section.items.length} error={section.error} onRetry={section.retry} />
      {!section.loading && !section.error && !section.items.length && (
        <Text style={[styles.body, { color: theme.muted }]}>{t('common.empty')}</Text>
      )}
    </>
  );
  const stats = [
    { value: services.total, label: t('nav.services') },
    { value: doctors.total, label: t('home.metric.doctors'), note: t('home.metric.doctorsNote') },
    { value: articles.total, label: t('nav.articles') },
    // shortcut: the clinic time zone is fixed here; read it from clinic settings if the clinic moves.
    { value: 'UTC+9', label: t('stats.clinicTime'), note: 'Asia/Seoul' },
  ];

  return (
    <Page>
      <HeroSlider />
      <View style={styles.stats}>
        {stats.map((stat) => (
          <View accessible key={stat.label} style={styles.stat}>
            <GlassSurface style={styles.statCard}>
              <Text style={[styles.value, { color: theme.primary }]}>{stat.value}</Text>
              <Text style={[styles.bold, { color: theme.navy }]}>{stat.label}</Text>
              {stat.note && <Text style={[styles.small, { color: theme.muted }]}>{stat.note}</Text>}
            </GlassSurface>
          </View>
        ))}
      </View>

      {heading(t('home.departments.title'), t('home.departments.link'), '/services')}
      {services.items.length > 0 && <Carousel items={services.items} renderItem={(item) => <ServiceSlide service={item} />} />}
      {state(services)}

      {heading(t('home.doctors.title'), t('home.doctors.link'), '/doctors')}
      {doctors.items.length > 0 && (
        <Carousel items={doctors.items} gap={16} rotate={0} renderItem={(item, active) => <DoctorSlide active={active} doctor={item} />} />
      )}
      {state(doctors)}

      <PromoOffers />
      {heading(t('offers.title'), t('offers.all'), '/services?discounted=1')}
      <Text style={[styles.body, { color: theme.text }]}>{t('offers.intro')}</Text>
      {offers.items.map((item) => <OfferCard key={item.id} service={item} />)}
      {state(offers)}

      {heading(t('home.articles.title'), t('home.articles.link'), '/articles')}
      {articles.items.length > 0 && (
        <Carousel items={articles.items} gap={16} rotate={35} renderItem={(item) => <ArticleSlide article={item} />} />
      )}
      {state(articles)}

      <Advertisements />
      <BookingGuide />
    </Page>
  );
}

const styles = StyleSheet.create({
  stats: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md },
  stat: { width: '48%' },
  statCard: { padding: spacing.md, minHeight: 112, gap: spacing.xs },
  value: { fontSize: type.title, fontWeight: '700' },
  heading: { marginTop: spacing.md },
  link: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, minHeight: 44 },
  bold: { fontSize: type.body, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  small: { fontSize: type.caption },
});
