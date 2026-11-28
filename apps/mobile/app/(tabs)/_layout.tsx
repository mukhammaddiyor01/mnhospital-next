import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing } from '@mnhospital/design-tokens';
import { useMobileLocalization } from '../../src/features/localization/MobileLocalizationProvider';
import { useTheme } from '../../src/ui/theme';

const tabs = [
  { name: 'index', key: 'tabs.home', icon: 'home' },
  { name: 'services', key: 'tabs.services', icon: 'medkit' },
  { name: 'doctors', key: 'tabs.doctors', icon: 'people' },
  { name: 'articles', key: 'tabs.articles', icon: 'newspaper' },
] as const;

export default function TabsLayout() {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.page },
        headerShadowVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: { color: theme.navy },
        sceneStyle: { backgroundColor: theme.page },
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarItemStyle: { height: 56 },
        tabBarStyle: [styles.bar, {
          backgroundColor: theme.card, borderColor: theme.line, bottom: insets.bottom + spacing.sm,
        }],
      }}
    >
      {tabs.map(({ name, key, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title: t(key),
            headerShown: name !== 'index',
            tabBarAccessibilityLabel: t(key),
            tabBarIcon: ({ focused }) => (
              <View style={[styles.icon, focused && { backgroundColor: theme.ink }]}>
                <Ionicons
                  color={focused ? theme.onInk : theme.muted}
                  name={focused ? icon : `${icon}-outline`}
                  size={22}
                />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  // The bar floats over content; screens reserve room with `TAB_BAR_SPACE`.
  bar: { position: 'absolute', marginHorizontal: spacing.xl, height: 64, paddingTop: 4, paddingBottom: 4,
    borderRadius: radius.pill, borderWidth: 1, borderTopWidth: 1, elevation: 8 },
  icon: { width: 48, height: 48, borderRadius: radius.card, alignItems: 'center', justifyContent: 'center' },
});
