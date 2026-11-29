import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { radius } from '@mnhospital/design-tokens';
import { useTheme, useThemeMode } from './theme';

function useReduceTransparency() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceTransparencyEnabled().then(setReduced).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduced);
    return () => subscription.remove();
  }, []);
  return reduced;
}

// Alpha suffixes are applied to the token colors, so glass follows both palettes.
// shortcut: Android gets a more opaque fill instead of blur (expo-blur needs a BlurTargetView there).
export function GlassSurface({ children, style, round = radius.card, bar }: {
  children?: ReactNode; style?: StyleProp<ViewStyle>; round?: number; bar?: boolean;
}) {
  const theme = useTheme();
  const { mode } = useThemeMode();
  const blur = Platform.OS === 'ios' && !useReduceTransparency();
  const fill = theme.card + (blur ? '80' : bar ? 'FF' : 'D9');
  const edge = theme[mode === 'dark' ? 'navy' : 'card'] + (mode === 'dark' ? '33' : 'CC');
  return (
    <View style={[{ borderRadius: round, boxShadow: `0px 8px 24px ${mode === 'dark' ? '#00000059' : theme.primary + '24'}` }, style]}>
      <View style={[StyleSheet.absoluteFill, styles.clip, { borderRadius: round }]}>
        {blur && <BlurView intensity={40} tint={mode} style={StyleSheet.absoluteFill} />}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: fill }]} />
      </View>
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { borderRadius: round, borderWidth: 1, borderColor: edge,
          boxShadow: `inset 1px 1px 3px ${edge}` }]}
      />
      {children}
    </View>
  );
}

const CIRCLES = [
  { top: 40, right: -60, size: 220 },
  { top: '42%', left: -90, size: 240 },
  { bottom: 20, right: -40, size: 200 },
] as const;

// Fixed blue and white backdrop that gives the glass something to blur.
export function Background() {
  const theme = useTheme();
  const { mode } = useThemeMode();
  const colors = mode === 'dark'
    ? [theme.page, theme.primarySoft, theme.page] as const
    : [theme.primarySoft, theme.card, theme.primarySoft] as const;
  const tint = theme.primary + (mode === 'dark' ? '1A' : '29');
  return (
    <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill}>
      {CIRCLES.map(({ size, ...position }, index) => (
        <View
          key={index}
          style={[styles.circle, position, { width: size, height: size, backgroundColor: tint,
            boxShadow: `0px 0px 80px 40px ${tint}` }]}
        />
      ))}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  circle: { position: 'absolute', borderRadius: 999 },
});
