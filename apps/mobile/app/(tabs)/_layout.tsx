import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing } from '@mnhospital/design-tokens';
import { AssistantDock } from '../../src/features/assistant/AssistantDock';
import { useMobileLocalization } from '../../src/features/localization/MobileLocalizationProvider';
import { AppHeader } from '../../src/ui/AppHeader';
import { Background, GlassSurface } from '../../src/ui/glass';
import { ScrollProvider, TAB_BAR_HEIGHT } from '../../src/ui/page';
import { useTheme } from '../../src/ui/theme';

const tabs = [
  { name: 'index', key: 'nav.home', icon: 'home-outline' },
  { name: 'services', key: 'nav.services', icon: 'medkit-outline' },
  { name: 'doctors', key: 'nav.doctors', icon: 'people-outline' },
  { name: 'articles', key: 'nav.articles', icon: 'newspaper-outline' },
  { name: 'appointments', key: 'nav.appointments', icon: 'calendar-outline' },
  { name: 'contact', key: 'nav.contact', icon: 'headset-outline' },
] as const;
// Reached from links; they keep the header, navbar and assistant buttons.
const hidden = ['service/[id]', 'doctor/[id]', 'article/[id]', 'about', 'visit-guide', 'my-page', 'register', 'checkout/[id]', 'reports', 'notifications', 'live-chat', 'payments',
  'messages/index', 'messages/[id]'];

export default function TabsLayout() {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const insets = useSafeAreaInsets();
  return (
    <ScrollProvider>
      <View style={styles.fill}>
        <Background />
        <Tabs
          backBehavior="history"
          screenOptions={{
            headerShown: false,
            sceneStyle: styles.scene,
            tabBarHideOnKeyboard: true,
            tabBarActiveTintColor: theme.primary,
            tabBarInactiveTintColor: theme.muted,
            tabBarActiveBackgroundColor: theme.primarySoft,
            tabBarAllowFontScaling: false,
            tabBarLabelPosition: 'below-icon',
            tabBarItemStyle: styles.item,
            tabBarBackground: () => <GlassSurface bar round={radius.pill} style={StyleSheet.absoluteFill} />,
            tabBarStyle: [styles.bar, { bottom: insets.bottom + spacing.sm }],
          }}
        >
          {tabs.map(({ name, key, icon }) => (
            <Tabs.Screen
              key={name}
              name={name}
              options={{
                title: t(key),
                tabBarAccessibilityLabel: t(key),
                // Six labels share a phone width, so long ones shrink instead of being cut.
                tabBarLabel: ({ focused }) => (
                  <Text
                    adjustsFontSizeToFit
                    allowFontScaling={false}
                    numberOfLines={1}
                    style={[styles.label, { color: focused ? theme.primary : theme.muted }]}
                  >
                    {t(key)}
                  </Text>
                ),
                tabBarIcon: ({ focused }) => <Ionicons color={focused ? theme.primary : theme.muted} name={icon} size={20} />,
              }}
            />
          ))}
          {/* Not `href: null`: Expo Router 58 redirects away from those routes. */}
          {hidden.map((name) => (
            <Tabs.Screen key={name} name={name} options={{ tabBarButton: () => null, tabBarItemStyle: styles.gone }} />
          ))}
        </Tabs>
        <AppHeader />
        <AssistantDock />
      </View>
    </ScrollProvider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scene: { backgroundColor: 'transparent' },
  gone: { display: 'none' },
  // The bar floats over content; screens reserve room with `BOTTOM_SPACE`.
  bar: { position: 'absolute', marginHorizontal: spacing.sm, height: TAB_BAR_HEIGHT, paddingHorizontal: spacing.xs,
    paddingTop: spacing.xs, paddingBottom: spacing.xs, borderTopWidth: 0, backgroundColor: 'transparent', elevation: 0 },
  item: { borderRadius: radius.card, overflow: 'hidden' },
  label: { fontSize: 10, fontWeight: '700', alignSelf: 'stretch', textAlign: 'center' },
});
