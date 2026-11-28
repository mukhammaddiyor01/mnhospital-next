import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AccessibilityInfo, Animated, Pressable, StyleSheet, View, useWindowDimensions,
  type NativeScrollEvent, type NativeSyntheticEvent,
} from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { useMobileLocalization } from '../features/localization/MobileLocalizationProvider';
import { GlassSurface } from './glass';
import { useTheme } from './theme';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => subscription.remove();
  }, []);
  return reduced;
}

// Native version of the website's mobile coverflow: a centered card with both neighbours peeking.
export function Carousel<T extends { id: string }>({ items, renderItem, rotate = 8, gap = 12 }: {
  items: T[]; renderItem: (item: T, active: boolean) => ReactNode; rotate?: number; gap?: number;
}) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const reduced = useReducedMotion();
  // Full bleed with a 72% card, so both neighbours stay clearly visible beside the centered one.
  const width = Math.min(useWindowDimensions().width, 720);
  const card = Math.round(width * 0.72);
  const step = card + gap;
  // Looping renders three copies and silently returns to the middle one.
  const loop = items.length >= 4;
  const offset = loop ? items.length : 0;
  const data = loop ? [...items, ...items, ...items] : items;
  const [position, setPosition] = useState(offset);
  const list = useRef<{ scrollTo: (options: { x: number; animated: boolean }) => void }>(null);
  const x = useRef(new Animated.Value(offset * step)).current;

  useEffect(() => {
    setPosition(offset);
    list.current?.scrollTo({ x: offset * step, animated: false });
  }, [offset, step]);

  const settle = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    let next = Math.round(event.nativeEvent.contentOffset.x / step);
    if (loop && (next < offset || next >= offset * 2)) {
      next = (next % items.length) + offset;
      list.current?.scrollTo({ x: next * step, animated: false });
    }
    setPosition(next);
  };
  const go = (next: number) => {
    const target = Math.max(0, Math.min(data.length - 1, next));
    list.current?.scrollTo({ x: target * step, animated: !reduced });
    setPosition(target);
  };
  const current = items.length ? position % items.length : 0;
  const arrow = (direction: -1 | 1) => (
    <Pressable
      accessibilityLabel={t(direction < 0 ? 'common.previous' : 'common.next')}
      accessibilityRole="button"
      onPress={() => go(position + direction)}
    >
      <GlassSurface round={22} style={styles.arrow}>
        <Ionicons color={theme.primary} name={direction < 0 ? 'chevron-back' : 'chevron-forward'} size={20} />
      </GlassSurface>
    </Pressable>
  );

  return (
    <View style={styles.root}>
      <Animated.ScrollView
        ref={list as never}
        horizontal
        decelerationRate="fast"
        snapToInterval={step}
        showsHorizontalScrollIndicator={false}
        contentOffset={{ x: offset * step, y: 0 }}
        contentContainerStyle={{ paddingHorizontal: (width - card) / 2, gap, paddingVertical: spacing.md }}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x } } }], { useNativeDriver: true })}
        onMomentumScrollEnd={settle}
        style={styles.scroll}
      >
        {data.map((item, index) => {
          const range = [(index - 1) * step, index * step, (index + 1) * step];
          const active = index === position;
          return (
            <Animated.View
              key={`${item.id}-${index}`}
              accessibilityElementsHidden={!active}
              importantForAccessibility={active ? 'auto' : 'no-hide-descendants'}
              style={{ width: card, opacity: x.interpolate({ inputRange: range, outputRange: [0.7, 1, 0.7], extrapolate: 'clamp' }),
                transform: reduced ? [] : [
                  { perspective: 900 },
                  { rotateY: x.interpolate({ inputRange: range, outputRange: [`-${rotate}deg`, '0deg', `${rotate}deg`], extrapolate: 'clamp' }) },
                  { scale: x.interpolate({ inputRange: range, outputRange: [0.92, 1, 0.92], extrapolate: 'clamp' }) },
                ] }}
            >
              {renderItem(item, active)}
            </Animated.View>
          );
        })}
      </Animated.ScrollView>
      {items.length > 1 && (
        <View style={styles.controls}>
          {arrow(-1)}
          <View style={styles.dots}>
            {items.map((item, index) => (
              <View key={item.id} style={[styles.dot, { backgroundColor: index === current ? theme.primary : theme.line },
                index === current && styles.activeDot]} />
            ))}
          </View>
          {arrow(1)}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.xs },
  scroll: { marginHorizontal: -spacing.md },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  activeDot: { width: 26 },
});
