import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { languageOptions } from '../features/localization/localizationModel';
import { useMobileLocalization } from '../features/localization/MobileLocalizationProvider';
import { openWebsite } from './Footer';
import { GlassSurface } from './glass';
import { useTheme, useThemeMode } from './theme';

export function AppHeader() {
  const theme = useTheme();
  const { mode, toggle } = useThemeMode();
  const { t, language, setLanguage } = useMobileLocalization();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const index = languageOptions.findIndex(({ code }) => code === language);
  const next = languageOptions[(index + 1) % languageOptions.length];
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + spacing.xs }]}>
      {/* Keeps scrolled content from running under the status bar clock. */}
      <View style={[styles.status, { height: insets.top, backgroundColor: theme.page + 'F2' }]} />
      {/* Two rows like the website: brand and actions above, full-width search below. */}
      <GlassSurface bar style={styles.bar}>
        <View style={styles.row}>
          <Pressable accessibilityLabel="MN Hospital" accessibilityRole="link" onPress={() => router.navigate('/')} style={styles.brand}>
            <Image source={require('../../assets/img/mn-logo-mark.png')} style={styles.logo} resizeMode="contain" />
            <Text maxFontSizeMultiplier={1.3} numberOfLines={1} style={[styles.name, { color: theme.navy }]}>MN Hospital</Text>
          </Pressable>
          <Pressable accessibilityLabel={t('theme.toggle')} accessibilityRole="button" onPress={toggle} style={styles.button}>
            <Ionicons color={theme.navy} name={mode === 'dark' ? 'sunny-outline' : 'moon-outline'} size={20} />
          </Pressable>
          <Pressable
            accessibilityLabel={`${t('language.label')}: ${next.label}`}
            accessibilityRole="button"
            onPress={() => setLanguage(next.code)}
            style={styles.button}
          >
            <Text maxFontSizeMultiplier={1.3} style={[styles.language, { color: theme.navy }]}>{languageOptions[index].short}</Text>
          </Pressable>
          {/* The account area stays on the website until native sessions are enabled. */}
          <Pressable
            accessibilityHint={t('services.bookHint')}
            accessibilityLabel={t('nav.myPage')}
            accessibilityRole="link"
            onPress={() => openWebsite('/mypage')}
            style={styles.button}
          >
            <Ionicons color={theme.primary} name="person-circle-outline" size={26} />
          </Pressable>
        </View>
        <View style={[styles.search, { backgroundColor: theme.card + '99', borderColor: theme.line }]}>
          <Ionicons color={theme.muted} name="search" size={16} />
          <TextInput
            accessibilityLabel={t('search.all')}
            maxLength={50}
            onChangeText={setQuery}
            onSubmitEditing={() => query.trim() && router.navigate({ pathname: '/services', params: { q: query.trim(), category: '', discounted: '' } })}
            placeholder={t('search.all')}
            placeholderTextColor={theme.muted}
            returnKeyType="search"
            style={[styles.input, { color: theme.text }]}
            value={query}
          />
        </View>
      </GlassSurface>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: spacing.sm },
  status: { position: 'absolute', top: 0, left: 0, right: 0 },
  bar: { padding: spacing.xs, gap: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  brand: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, height: 48, paddingLeft: spacing.xs },
  name: { flexShrink: 1, fontSize: type.heading, fontWeight: '700' },
  button: { width: 44, height: 48, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 40, height: 28 },
  search: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, height: 44,
    borderRadius: radius.control, borderWidth: 1, paddingHorizontal: spacing.sm },
  input: { flex: 1, fontSize: type.caption, height: 44, padding: 0 },
  language: { fontSize: type.body, fontWeight: '700' },
});
