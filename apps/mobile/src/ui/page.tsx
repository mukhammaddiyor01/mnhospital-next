import { createContext, useContext, useMemo, useRef, useState, type ComponentRef, type ReactNode, type RefObject } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useIsFocused } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '@mnhospital/design-tokens';
import { Footer } from './Footer';

export const HEADER_HEIGHT = 112;
export const TAB_BAR_HEIGHT = 64;
// Navbar plus the two floating assistant buttons, so the last footer line stays reachable.
export const BOTTOM_SPACE = 220;

export function useTabBarHeight() {
  const fontScale = useWindowDimensions().fontScale;
  return TAB_BAR_HEIGHT + Math.round(Math.max(0, fontScale - 1) * 40);
}

export function useBottomSpace() {
  return BOTTOM_SPACE + useTabBarHeight() - TAB_BAR_HEIGHT;
}

type ScrollToTop = () => void;
const ScrollContext = createContext<{
  scrolled: boolean; far: boolean; top: RefObject<ScrollToTop | null>;
  report: (offset: number) => void;
} | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [far, setFar] = useState(false);
  const top = useRef<ScrollToTop | null>(null);
  const value = useMemo(() => ({
    scrolled, far, top,
    report: (offset: number) => {
      if (offset > 8) setScrolled(true);
      setFar(offset > 500);
    },
  }), [scrolled, far]);
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export function useScrollState() {
  const value = useContext(ScrollContext);
  if (!value) throw new Error('ScrollProvider is missing');
  return value;
}

// The focused scroll view owns the "back to top" button.
export function useScrollReporter(scrollToTop: ScrollToTop) {
  const { report, top } = useScrollState();
  const focused = useIsFocused();
  if (focused) top.current = scrollToTop;
  return (event: NativeSyntheticEvent<NativeScrollEvent>) => report(event.nativeEvent.contentOffset.y);
}

export function useHeaderSpace() {
  return useSafeAreaInsets().top + HEADER_HEIGHT;
}

// Every screen scrolls under the glass header and navbar and ends with the website footer.
export function Page({ children }: { children: ReactNode }) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const onScroll = useScrollReporter(() => ref.current?.scrollTo({ y: 0, animated: true }));
  const paddingTop = useHeaderSpace() + spacing.sm;
  const paddingBottom = useBottomSpace();
  return (
    <ScrollView
      ref={ref}
      onScroll={onScroll}
      scrollEventThrottle={32}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, { paddingTop, paddingBottom }]}
    >
      {children}
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.md, width: '100%', maxWidth: 720,
    alignSelf: 'center' },
});
