import Ionicons from '@expo/vector-icons/Ionicons';
import { router, usePathname } from 'expo-router';
import { useEffect, useState, type ComponentProps } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing, type } from '@mnhospital/design-tokens';
import { GlassSurface } from '../../ui/glass';
import { useScrollState, useTabBarHeight } from '../../ui/page';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { AssistantSheet } from './AssistantSheet';

function useKeyboardOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', () => setOpen(true));
    const hidden = Keyboard.addListener('keyboardDidHide', () => setOpen(false));
    return () => { shown.remove(); hidden.remove(); };
  }, []);
  return open;
}

export function AssistantDock() {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const { scrolled, far, top, report } = useScrollState();
  const keyboard = useKeyboardOpen();
  const path = usePathname();
  const home = path === '/';
  // "Back to top" belongs to the screen that was scrolled; hide it after a route change.
  useEffect(() => report(0), [path]);
  const [intro, setIntro] = useState(true);
  const [tooltip, setTooltip] = useState(true);
  const [open, setOpen] = useState(false);

  // Labels and the help bubble show once per app launch.
  useEffect(() => {
    const labels = setTimeout(() => setIntro(false), 3000);
    const bubble = setTimeout(() => setTooltip(false), 5000);
    return () => { clearTimeout(labels); clearTimeout(bubble); };
  }, []);
  const labelled = home && intro && !scrolled;

  const button = (icon: ComponentProps<typeof Ionicons>['name'], label: string, onPress: () => void, solid: boolean) => {
    const color = solid ? theme.onPrimary : theme.primary;
    const content = (
      <>
        {labelled && <Text maxFontSizeMultiplier={1.3} style={[styles.label, { color }]}>{label}</Text>}
        <Ionicons color={color} name={icon} size={24} />
      </>
    );
    return (
      <Pressable accessibilityLabel={label} accessibilityRole="button" onPress={onPress}>
        {solid
          ? <View style={[styles.button, labelled && styles.pill, { backgroundColor: theme.primary }]}>{content}</View>
          : <GlassSurface round={26} style={[styles.button, labelled && styles.pill]}>{content}</GlassSurface>}
      </Pressable>
    );
  };

  return (
    <>
      {!keyboard && (
        <View pointerEvents="box-none" style={[styles.dock, { bottom: insets.bottom + spacing.sm + tabBarHeight + 12 }]}>
          {far && (
            <Pressable accessibilityLabel={t('common.top')} accessibilityRole="button" onPress={() => top.current?.()}>
              <GlassSurface round={22} style={styles.small}><Ionicons color={theme.primary} name="arrow-up" size={20} /></GlassSurface>
            </Pressable>
          )}
          {home && tooltip && (
            <GlassSurface style={styles.tooltip}>
              <Pressable accessibilityRole="button" onPress={() => { setTooltip(false); setOpen(true); }} style={styles.tooltipText}>
                <Text style={[styles.label, { color: theme.navy }]}>{t('assistant.helpGuest')}</Text>
                <Text style={[styles.caption, { color: theme.primary }]}>{t('assistant.helpAction')}</Text>
              </Pressable>
              <Pressable accessibilityLabel={t('common.close')} accessibilityRole="button" onPress={() => setTooltip(false)} style={styles.small}>
                <Ionicons color={theme.muted} name="close" size={18} />
              </Pressable>
            </GlassSurface>
          )}
          {button('hardware-chip-outline', t('assistant.open'), () => { setTooltip(false); setOpen(true); }, false)}
          {path !== '/live-chat' && button('chatbubble-ellipses', t('chat.live'), () => router.navigate('/live-chat'), true)}
        </View>
      )}
      <AssistantSheet open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  dock: { position: 'absolute', right: spacing.md, gap: spacing.sm, alignItems: 'flex-end' },
  button: { minWidth: 52, height: 52, borderRadius: 26, flexDirection: 'row', gap: spacing.sm, alignItems: 'center',
    justifyContent: 'center' },
  pill: { paddingHorizontal: spacing.md },
  small: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  tooltip: { flexDirection: 'row', maxWidth: 260 },
  tooltipText: { flexShrink: 1, padding: spacing.sm, minHeight: 44 },
  label: { fontSize: type.body, fontWeight: '700' },
  caption: { fontSize: type.caption },
});
