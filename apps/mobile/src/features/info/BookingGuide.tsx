import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Button } from '../../ui/components';
import { openWebsite } from '../../ui/Footer';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

const steps = [
  { icon: 'medkit-outline', title: 'home.trust.accredited', text: 'home.trust.accreditedText' },
  { icon: 'calendar-outline', title: 'home.trust.labs', text: 'home.trust.labsText' },
  { icon: 'card-outline', title: 'home.trust.personal', text: 'home.trust.personalText' },
] as const;

// "How to book" and the call to action. Booking itself stays on the website until native sessions are live.
export function BookingGuide() {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  return (
    <>
      <GlassSurface style={styles.card}>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.navy }]}>{t('home.trust.title')}</Text>
        <Text style={[styles.body, { color: theme.text }]}>{t('home.trust.intro')}</Text>
        {steps.map((step, index) => (
          <View key={step.title} style={styles.step}>
            <Ionicons color={theme.primary} name={step.icon} size={24} />
            <View style={styles.fill}>
              <Text style={[styles.bold, { color: theme.navy }]}>{index + 1}. {t(step.title)}</Text>
              <Text style={[styles.body, { color: theme.text }]}>{t(step.text)}</Text>
            </View>
          </View>
        ))}
      </GlassSurface>
      <GlassSurface style={styles.card}>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.navy }]}>
          {t('home.cta.title1')}{'\n'}{t('home.cta.title2')}
        </Text>
        <Text style={[styles.body, { color: theme.text }]}>{t('home.cta.intro')}</Text>
        <Button hint={t('services.bookHint')} label={t('home.cta.schedule')} onPress={() => openWebsite('/appointment')} />
      </GlassSurface>
    </>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.md },
  step: { flexDirection: 'row', gap: spacing.sm },
  fill: { flex: 1, gap: spacing.xs },
  title: { fontSize: type.title, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  bold: { fontSize: type.body, fontWeight: '700' },
});
