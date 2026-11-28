import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import {
  CardText, Chips, IconButton, Photo, SearchBar, SectionHeader, StateView, TAB_BAR_SPACE, Title,
} from '../../ui/components';
import { useTheme, useThemeMode } from '../../ui/theme';
import { useCategoryOptions } from '../catalog/useCategoryOptions';
import { LanguageSwitcher } from '../localization/LanguageSwitcher';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { ServiceTile } from '../services/ServiceCard';
import { useHomeViewModel } from './useHomeViewModel';

export function HomeScreen() {
  const { services, offer, doctors, loading, error, retry, openServices } = useHomeViewModel();
  const { t, label } = useMobileLocalization();
  const { mode, toggle } = useThemeMode();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const categories = useCategoryOptions('services', '');

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.sm }]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.topBar}>
        <LanguageSwitcher />
        <IconButton icon={mode === 'dark' ? 'sunny-outline' : 'moon-outline'} label={t('theme.toggle')} onPress={toggle} />
      </View>
      <Title>{t('home.title')}</Title>
      <View style={styles.searchRow}>
        <SearchBar value="" placeholder={t('search.services')} onSubmit={(q) => q && openServices({ q })} />
      </View>

      {offer && (
        <View style={[styles.banner, { backgroundColor: theme.ink }]}>
          <View style={styles.bannerText}>
            <Text style={[styles.offer, { color: theme.inkAccent }]}>
              {offer.discountPercent}% {t('services.discount')}
            </Text>
            <Text numberOfLines={2} style={[styles.bannerTitle, { color: theme.onInk }]}>{offer.title}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push(`/service/${offer.id}`)}
              style={[styles.bannerButton, { backgroundColor: theme.onInk }]}
            >
              <Text style={[styles.bannerButtonText, { color: theme.ink }]}>{t('home.view')}</Text>
            </Pressable>
          </View>
          <Photo uri={offer.image} name={offer.title} variant="thumb" />
        </View>
      )}

      <SectionHeader title={t('tabs.services')} onSeeAll={() => openServices({})} />
      <Chips options={categories} selected="" onSelect={(category) => openServices({ category })} />
      <View style={styles.grid}>
        {services.map((service) => (
          <View key={service.id} style={styles.cell}><ServiceTile service={service} /></View>
        ))}
      </View>

      {doctors.length > 0 && <SectionHeader title={t('tabs.doctors')} onSeeAll={() => router.navigate('/doctors')} />}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.doctors}>
        {doctors.map((doctor) => (
          <Pressable
            accessibilityRole="link"
            key={doctor.id}
            onPress={() => router.push(`/doctor/${doctor.id}`)}
            style={[styles.doctor, { backgroundColor: theme.card }]}
          >
            <Photo uri={doctor.image} name={doctor.name} variant="thumb" />
            <View style={styles.doctorText}>
              <CardText title={doctor.name} lines={[label(doctor.specialty)]} />
              <Ionicons color={theme.muted} name="chevron-forward" size={18} />
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <StateView loading={loading} error={error} onRetry={retry} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: TAB_BAR_SPACE, gap: spacing.md, width: '100%', maxWidth: 720,
    alignSelf: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  searchRow: { flexDirection: 'row' },
  banner: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg,
    borderRadius: radius.card },
  bannerText: { flex: 1, gap: spacing.sm },
  offer: { fontSize: type.title, fontWeight: '700' },
  bannerTitle: { fontSize: type.body },
  bannerButton: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', paddingHorizontal: spacing.lg,
    borderRadius: radius.control },
  bannerButtonText: { fontSize: type.body, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md },
  cell: { width: '48%' },
  doctors: { gap: spacing.md },
  doctor: { width: 200, padding: spacing.sm, gap: spacing.sm, borderRadius: radius.card, minHeight: 44 },
  doctorText: { flexDirection: 'row', alignItems: 'center' },
});
