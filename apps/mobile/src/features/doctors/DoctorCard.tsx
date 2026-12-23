import { memo } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Badge, Button, Photo } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import type { Doctor } from '../catalog/catalogModel';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

export const DoctorCard = memo(function DoctorCard({ doctor }: { doctor: Doctor }) {
  const theme = useTheme();
  const { t, label, locale } = useMobileLocalization();
  const open = () => router.push(`/doctor/${doctor.id}`);
  const stat = (name: string, value: number | null) => (
    <View style={styles.stat}>
      <Text style={[styles.small, { color: theme.muted }]}>{name}</Text>
      <Text style={[styles.body, { color: theme.navy }]}>{value === null ? '—' : value.toLocaleString(locale)}</Text>
    </View>
  );
  return (
    <GlassSurface style={styles.card}>
      <Pressable accessibilityLabel={doctor.name} accessibilityRole="link" onPress={open}>
        <Photo uri={doctor.image} name={doctor.name} variant="hero" />
      </Pressable>
      {doctor.specialty && <Badge>{label(doctor.specialty)}</Badge>}
      <Text accessibilityRole="header" style={[styles.heading, { color: theme.navy }]}>{doctor.name}</Text>
      {doctor.experience !== null && (
        <Text style={[styles.small, { color: theme.muted }]}>{t('doctors.experience')}: {doctor.experience}</Text>
      )}
      <View style={styles.stats}>
        {stat(t('doctors.views'), doctor.views)}
        {stat(t('doctors.likes'), doctor.likes)}
      </View>
      <Button label={t('home.doctor.book')} onPress={open} />
    </GlassSurface>
  );
});

const styles = StyleSheet.create({
  card: { padding: spacing.sm, gap: spacing.sm },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body, fontWeight: '700' },
  small: { fontSize: type.caption },
  stats: { flexDirection: 'row' },
  stat: { flex: 1, gap: spacing.xs },
});
