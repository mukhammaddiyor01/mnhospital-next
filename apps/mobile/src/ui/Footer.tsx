import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { websiteUrl } from '../features/catalog/catalogApi';
import { useMobileLocalization } from '../features/localization/MobileLocalizationProvider';
import type { MobileCopyKey } from '../features/localization/localizationModel';
import { GlassSurface } from './glass';
import { useTheme } from './theme';

const links = [
  ['footer.about', '/about'], ['footer.medicalServices', '/services'], ['footer.findDoctor', '/doctors'],
  ['footer.healthArticles', '/articles'], ['footer.book', '/appointments'], ['visit.title', '/visit-guide'],
  ['footer.contact', '/contact'],
] as const;

export function openWebsite(path: string) {
  const url = websiteUrl(path);
  if (url) Linking.openURL(url).catch(() => {});
}

export function Footer() {
  const { t } = useMobileLocalization();
  const theme = useTheme();
  const heading = [styles.heading, { color: theme.navy }];
  const text = [styles.text, { color: theme.text }];
  const small = [styles.small, { color: theme.muted }];
  const link = (key: MobileCopyKey, onPress: () => void) => (
    <Pressable accessibilityRole="link" key={key} onPress={onPress} style={styles.link}>
      <Text style={text}>{t(key)}</Text>
    </Pressable>
  );
  const contact = (icon: 'location-outline' | 'call-outline' | 'time-outline', label: MobileCopyKey, body: React.ReactNode) => (
    <View style={styles.contact}>
      <Ionicons color={theme.primary} name={icon} size={20} />
      <View style={styles.fill}>
        <Text style={small}>{t(label)}</Text>
        {body}
      </View>
    </View>
  );
  return (
    <View style={styles.footer}>
      <GlassSurface style={styles.card}>
        <Text accessibilityRole="header" style={heading}>{t('footer.explore')}</Text>
        {links.map(([key, path]) => link(key, () => router.navigate(path)))}
      </GlassSurface>
      <GlassSurface style={styles.card}>
        <Text accessibilityRole="header" style={heading}>{t('footer.getInTouch')}</Text>
        {contact('location-outline', 'footer.visit', <Text style={text}>{t('footer.address')}{'\n'}{t('footer.building')}</Text>)}
        {contact('call-outline', 'footer.call', link('contact.privateLink', () => router.navigate('/doctors')))}
        {contact('time-outline', 'footer.hours', <Text style={text}>{t('footer.emergencyCare')}{'\n'}{t('footer.weekdays')}</Text>)}
      </GlassSurface>
      <GlassSurface style={styles.card}>
        <View style={styles.contact}>
          <Image source={require('../../assets/img/mn-logo-mark.png')} style={styles.logo} resizeMode="contain" />
          <Text style={heading}>MN Hospital</Text>
        </View>
        <Text style={text}>{t('footer.description')}</Text>
        {link('footer.plan', () => router.navigate('/visit-guide'))}
      </GlassSurface>
      <Text style={[small, styles.center]}>© {new Date().getFullYear()} {t('footer.rights')}</Text>
      <Pressable accessibilityRole="button" onPress={() => Linking.openURL('tel:119').catch(() => {})} style={styles.link}>
        <Text style={[styles.heading, styles.center, { color: theme.primary }]}>{t('footer.emergency')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { gap: spacing.md, marginTop: spacing.lg },
  card: { padding: spacing.md, gap: spacing.sm },
  heading: { fontSize: type.heading, fontWeight: '700' },
  text: { fontSize: type.body, lineHeight: 22 },
  small: { fontSize: type.caption },
  link: { minHeight: 44, justifyContent: 'center' },
  contact: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  fill: { flex: 1 },
  logo: { width: 48, height: 30 },
  center: { textAlign: 'center' },
});
