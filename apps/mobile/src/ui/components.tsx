import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import {
  ActivityIndicator, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import type { CatalogError } from '../features/catalog/catalogModel';
import { useMobileLocalization } from '../features/localization/MobileLocalizationProvider';
import { useTheme } from './theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

// Room for the floating tab bar.
export const TAB_BAR_SPACE = 112;

export function Title({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return <Text accessibilityRole="header" style={[styles.title, { color: theme.navy }]}>{children}</Text>;
}

export function Body({ children, muted }: { children: ReactNode; muted?: boolean }) {
  const theme = useTheme();
  return <Text style={[styles.body, { color: muted ? theme.muted : theme.text }]}>{children}</Text>;
}

export function Badge({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <Text style={[styles.badge, { color: theme.primary, backgroundColor: theme.primarySoft }]}>{children}</Text>
  );
}

export function Button({ label, onPress, hint }: { label: string; onPress: () => void; hint?: string }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityHint={hint}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 }]}
    >
      <Text style={[styles.buttonText, { color: theme.onPrimary }]}>{label}</Text>
    </Pressable>
  );
}

export function IconButton({ icon, label, onPress, active }: {
  icon: IconName; label: string; onPress: () => void; active?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, styles.center,
        { backgroundColor: active ? theme.primary : theme.card, opacity: pressed ? 0.8 : 1 }]}
    >
      <Ionicons color={active ? theme.onPrimary : theme.navy} name={icon} size={22} />
    </Pressable>
  );
}

export function SearchBar({ value, placeholder, onSubmit }: {
  value: string; placeholder: string; onSubmit: (text: string) => void;
}) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return (
    <View style={[styles.search, { backgroundColor: theme.card, borderColor: theme.line }]}>
      <Ionicons color={theme.muted} name="search" size={20} />
      <TextInput
        accessibilityLabel={placeholder}
        maxLength={50}
        onChangeText={setDraft}
        onSubmitEditing={() => onSubmit(draft.trim())}
        placeholder={placeholder}
        placeholderTextColor={theme.muted}
        returnKeyType="search"
        style={[styles.searchInput, { color: theme.text }]}
        value={draft}
      />
      {draft ? (
        <Pressable
          accessibilityLabel={t('search.clear')}
          accessibilityRole="button"
          onPress={() => { setDraft(''); onSubmit(''); }}
          style={[styles.clear, styles.center]}
        >
          <Ionicons color={theme.muted} name="close-circle" size={20} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function Chips({ options, selected, onSelect }: {
  options: { value: string; label: string }[]; selected: string; onSelect: (value: string) => void;
}) {
  const theme = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
      {options.map((option) => {
        const active = option.value === selected;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            key={option.value || 'all'}
            onPress={() => onSelect(option.value)}
            style={[styles.chip, styles.center, { backgroundColor: active ? theme.primary : theme.card }]}
          >
            <Text style={[styles.chipText, { color: active ? theme.onPrimary : theme.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[styles.heading, { color: theme.navy }]}>{title}</Text>
      {onSeeAll && (
        <Pressable
          accessibilityLabel={`${t('home.seeAll')}: ${title}`}
          accessibilityRole="link"
          onPress={onSeeAll}
          style={styles.seeAll}
        >
          <Text style={[styles.caption, { color: theme.muted }]}>{t('home.seeAll')}</Text>
          <Ionicons color={theme.muted} name="chevron-forward" size={14} />
        </Pressable>
      )}
    </View>
  );
}

// Decorative: the card or screen title already names the subject.
export function Photo({ uri, name, variant }: {
  uri: string | null; name: string; variant: 'thumb' | 'tile' | 'hero';
}) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [uri]);
  const frame = [styles[variant], { backgroundColor: theme.primarySoft }];

  if (!uri || failed) {
    return (
      <View style={[frame, styles.center]}>
        <Text style={[styles.title, { color: theme.primary }]}>{name.slice(0, 1).toUpperCase()}</Text>
      </View>
    );
  }
  return <Image onError={() => setFailed(true)} source={{ uri }} style={frame} />;
}

export function Card({ children, onPress }: { children: ReactNode; onPress?: () => void }) {
  const theme = useTheme();
  const frame = [styles.card, { backgroundColor: theme.card, borderColor: theme.line }];
  if (!onPress) return <View style={frame}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={({ pressed }) => [...frame, { opacity: pressed ? 0.8 : 1 }]}
    >
      {children}
    </Pressable>
  );
}

export function CardText({ title, lines, badge }: { title: string; lines: (string | null)[]; badge?: string | null }) {
  const theme = useTheme();
  return (
    <View style={styles.cardText}>
      {badge ? <Badge>{badge}</Badge> : null}
      <Text accessibilityRole="header" style={[styles.cardTitle, { color: theme.navy }]}>{title}</Text>
      {lines.filter(Boolean).map((line, index) => (
        <Text key={index} numberOfLines={2} style={[styles.caption, { color: theme.muted }]}>{line}</Text>
      ))}
    </View>
  );
}

// Photo with a dark information panel, two per row.
export function TileCard({ uri, title, eyebrow, footnote, onPress }: {
  uri: string | null; title: string; eyebrow: string | null; footnote: string | null; onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={({ pressed }) => [styles.tileCard, { backgroundColor: theme.card, opacity: pressed ? 0.8 : 1 }]}
    >
      <Photo uri={uri} name={title} variant="tile" />
      <View style={[styles.tilePanel, { backgroundColor: theme.ink }]}>
        {eyebrow ? <Text numberOfLines={1} style={[styles.caption, { color: theme.inkAccent }]}>{eyebrow}</Text> : null}
        <Text numberOfLines={1} style={[styles.cardTitle, { color: theme.onInk }]}>{title}</Text>
        {footnote ? <Text numberOfLines={1} style={[styles.caption, { color: theme.onInk }]}>{footnote}</Text> : null}
      </View>
    </Pressable>
  );
}

export function StateView({ loading, error, onRetry }: {
  loading: boolean; error: CatalogError | null; onRetry: () => void;
}) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  return (
    <View style={styles.state}>
      {loading && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}
      {error && (
        <Text accessibilityRole="alert" style={[styles.stateText, { color: theme.muted }]}>
          {t(error === 'configuration' ? 'common.configurationError' : 'common.unavailable')}
        </Text>
      )}
      {error && <Button label={t('common.retry')} onPress={onRetry} />}
    </View>
  );
}

interface ListState<T> {
  items: T[]; loading: boolean; refreshing: boolean; error: CatalogError | null; hasMore: boolean;
  retry: () => void; refresh: () => void; loadMore: () => void;
}

export function CatalogList<T extends { id: string }>({ list, label, renderCard, columns = 1 }: {
  list: ListState<T>; label: string; renderCard: (item: T) => ReactNode; columns?: 1 | 2;
}) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const { items, loading, refreshing, error, hasMore } = list;
  return (
    <FlatList
      accessibilityLabel={label}
      accessibilityState={{ busy: loading || refreshing }}
      contentContainerStyle={[styles.content, styles.tabContent]}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      numColumns={columns}
      data={items}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => <View style={columns > 1 ? styles.column : undefined}>{renderCard(item)}</View>}
      onRefresh={list.refresh}
      refreshing={refreshing}
      ListEmptyComponent={!loading && !error
        ? <Text accessibilityLiveRegion="polite" style={[styles.stateText, { color: theme.muted }]}>{t('common.empty')}</Text>
        : undefined}
      ListFooterComponent={
        <View style={styles.footer}>
          <StateView loading={loading && !refreshing} error={error} onRetry={list.retry} />
          {!loading && !error && hasMore && <Button label={t('common.loadMore')} onPress={list.loadMore} />}
        </View>
      }
    />
  );
}

// Pushed screens: square back button, centered title and an optional action pinned in the thumb zone.
export function DetailPage({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.fill, { backgroundColor: theme.page, paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <IconButton
          icon="arrow-back"
          label={t('common.back')}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
        <Text accessibilityRole="header" style={[styles.topTitle, { color: theme.navy }]}>{title}</Text>
        <View style={styles.iconButton} />
      </View>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: footer ? spacing.md : insets.bottom + spacing.lg }]}>
        {children}
      </ScrollView>
      {footer ? <View style={[styles.sticky, { paddingBottom: insets.bottom + spacing.sm }]}>{footer}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.md, gap: spacing.md, width: '100%', maxWidth: 720, alignSelf: 'center' },
  tabContent: { paddingBottom: TAB_BAR_SPACE },
  title: { fontSize: type.title, fontWeight: '700' },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 24 },
  caption: { fontSize: type.caption, lineHeight: 18 },
  badge: { alignSelf: 'flex-start', borderRadius: radius.control, overflow: 'hidden', fontSize: type.caption,
    fontWeight: '700', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  button: { minHeight: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg,
    borderRadius: radius.control },
  buttonText: { fontSize: type.body, fontWeight: '700' },
  center: { alignItems: 'center', justifyContent: 'center' },
  iconButton: { width: 48, height: 48, borderRadius: radius.control },
  search: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 48,
    borderRadius: radius.control, borderWidth: 1, paddingLeft: spacing.md },
  searchInput: { flex: 1, minHeight: 44, fontSize: type.body },
  clear: { width: 44, minHeight: 44 },
  chips: { gap: spacing.sm },
  chip: { minHeight: 44, minWidth: 64, paddingHorizontal: spacing.md, borderRadius: radius.control },
  chipText: { fontSize: type.body },
  section: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 },
  seeAll: { flexDirection: 'row', alignItems: 'center', minHeight: 44, paddingLeft: spacing.sm },
  thumb: { width: 88, height: 88, borderRadius: radius.control },
  tile: { width: '100%', aspectRatio: 1, borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card },
  hero: { width: '100%', aspectRatio: 4 / 3, borderRadius: radius.card },
  card: { flexDirection: 'row', gap: spacing.md, padding: spacing.sm, borderWidth: 1,
    borderRadius: radius.card, minHeight: 44 },
  cardText: { flex: 1, gap: spacing.xs, justifyContent: 'center' },
  cardTitle: { fontSize: type.body, fontWeight: '700' },
  tileCard: { borderRadius: radius.card, overflow: 'hidden', minHeight: 44 },
  tilePanel: { padding: spacing.sm, gap: 4 },
  row: { gap: spacing.md },
  column: { flex: 1, maxWidth: '48%' },
  state: { alignItems: 'center', gap: spacing.md },
  stateText: { textAlign: 'center', fontSize: type.body },
  footer: { alignItems: 'center', gap: spacing.md },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  topTitle: { flex: 1, textAlign: 'center', fontSize: type.heading, fontWeight: '700' },
  sticky: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
});
