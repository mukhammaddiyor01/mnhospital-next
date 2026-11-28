import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useIsFocused } from 'expo-router';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { palettes, radius, spacing, type } from '@mnhospital/design-tokens';
import { Button } from '../../ui/components';
import { useReducedMotion } from '../../ui/Carousel';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

const SLIDE_MS = 5000;
const slides = [
  { image: require('../../../assets/img/hospital-care-1.png'), key: 'home.slide1' },
  { image: require('../../../assets/img/hospital-care-2.png'), key: 'home.slide2' },
  { image: require('../../../assets/img/hospital-care-3.png'), key: 'home.slide3' },
] as const;

export function HeroSlider() {
  const { t } = useMobileLocalization();
  const theme = useTheme();
  const screen = useWindowDimensions();
  const width = Math.min(screen.width, 720) - spacing.md * 2;
  const height = Math.max(440, Math.round(screen.height * 0.62));
  const reduced = useReducedMotion();
  const focused = useIsFocused();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const zoom = useRef(new Animated.Value(1)).current;
  const playing = focused && !paused && !reduced;

  const show = (next: number) => {
    scroll.current?.scrollTo({ x: next * width, animated: !reduced });
    setIndex(next);
  };

  useEffect(() => {
    zoom.setValue(1);
    if (!playing) return;
    const animation = Animated.timing(zoom, { toValue: 1.08, duration: SLIDE_MS, easing: Easing.linear, useNativeDriver: true });
    animation.start();
    const timer = setTimeout(() => show((index + 1) % slides.length), SLIDE_MS);
    return () => { animation.stop(); clearTimeout(timer); };
  }, [index, playing, width]);

  const slide = slides[index];
  return (
    <View style={[styles.hero, { height }]}>
      <ScrollView
        ref={scroll}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
      >
        {slides.map((item, i) => (
          <View key={item.key} style={[styles.slide, { width, height }]}>
            <Animated.Image
              accessibilityLabel={t(`${item.key}.alt`)}
              source={item.image}
              resizeMode="cover"
              style={{ width, height, transform: [{ scale: i === index ? zoom : 1 }] }}
            />
          </View>
        ))}
      </ScrollView>
      {/* Text sits on a photo, so it uses the fixed dark ink in both modes. */}
      <LinearGradient
        colors={[`${palettes.light.ink}00`, `${palettes.light.ink}B3`, `${palettes.light.ink}F2`]}
        locations={[0.15, 0.5, 1]}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      {!reduced && (
        <Pressable
          accessibilityLabel={t(paused ? 'common.play' : 'common.pause')}
          accessibilityRole="button"
          onPress={() => setPaused(!paused)}
          style={styles.pause}
        >
          <Ionicons color={theme.onInk} name={paused ? 'play' : 'pause'} size={18} />
        </Pressable>
      )}
      <View pointerEvents="box-none" style={styles.content}>
        <Text style={[styles.brand, { color: theme.onInk }]}>MN Hospital</Text>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.onInk }]}>{t('home.title')}</Text>
        <Text style={[styles.body, { color: theme.onInk }]}>{t('home.intro')}</Text>
        <Button label={t('nav.book')} onPress={() => router.navigate('/appointments')} />
        <Pressable accessibilityRole="button" onPress={() => router.navigate('/services')} style={[styles.secondary, { borderColor: theme.onInk }]}>
          <Text style={[styles.bold, { color: theme.onInk }]}>{t('home.exploreServices')}</Text>
        </Pressable>
        <GlassSurface style={styles.caption}>
          <Text style={[styles.bold, { color: theme.navy }]}>{t(`${slide.key}.title`)}</Text>
          <Text style={[styles.small, { color: theme.text }]}>{t(`${slide.key}.description`)}</Text>
        </GlassSurface>
        <View style={styles.dots}>
          {slides.map((item, i) => (
            <Pressable
              accessibilityLabel={t(`${item.key}.title`)}
              accessibilityRole="button"
              accessibilityState={{ selected: i === index }}
              key={item.key}
              onPress={() => show(i)}
              style={styles.dotTarget}
            >
              <View style={[styles.dot, { backgroundColor: theme.onInk, opacity: i === index ? 1 : 0.45 }, i === index && styles.activeDot]} />
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.card, overflow: 'hidden' },
  slide: { overflow: 'hidden' },
  content: { position: 'absolute', left: spacing.md, right: spacing.md, bottom: spacing.xs, gap: spacing.sm },
  brand: { fontSize: type.body, fontWeight: '700' },
  title: { fontSize: type.title, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  bold: { fontSize: type.body, fontWeight: '700' },
  small: { fontSize: type.caption },
  secondary: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderRadius: radius.control },
  caption: { padding: spacing.sm },
  dots: { flexDirection: 'row', justifyContent: 'center' },
  dotTarget: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  activeDot: { width: 24 },
  pause: { position: 'absolute', top: spacing.md, right: spacing.md, width: 44, height: 44, borderRadius: 22,
    alignItems: 'center', justifyContent: 'center', backgroundColor: `${palettes.light.ink}80` },
});
