import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Button, Chips } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { SERVICE_ORDERS, validPriceRange } from './catalogModel';
import type { useListFilter } from './useListFilter';

// The website's "More filters": ordering and a range over the original price. The server does both.
export function PriceSort({ state }: { state: ReturnType<typeof useListFilter> }) {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const [open, setOpen] = useState(Boolean(state.order || state.min || state.max));
  const [min, setMin] = useState(state.min);
  const [max, setMax] = useState(state.max);
  useEffect(() => { setMin(state.min); setMax(state.max); }, [state.min, state.max]);
  const valid = validPriceRange(min, max);
  const field = (label: string, value: string, onChange: (text: string) => void) => (
    <TextInput
      accessibilityLabel={label}
      keyboardType="decimal-pad"
      maxLength={10}
      onChangeText={onChange}
      placeholder={label}
      placeholderTextColor={theme.muted}
      style={[styles.input, { color: theme.text, borderColor: theme.line }]}
      value={value}
    />
  );
  return (
    <View style={styles.root}>
      <Button secondary label={t('filter.more')} onPress={() => setOpen(!open)} />
      {open && (
        <GlassSurface style={styles.panel}>
          <Chips
            onSelect={state.setOrder}
            options={Object.keys(SERVICE_ORDERS).map((value) => ({
              value, label: t(`sort.${value as keyof typeof SERVICE_ORDERS}`),
            }))}
            selected={state.order || 'recommended'}
          />
          <Text style={[styles.small, { color: theme.muted }]}>{t('filter.priceHelp')}</Text>
          <View style={styles.range}>
            {field(t('filter.min'), min, setMin)}
            {field(t('filter.max'), max, setMax)}
          </View>
          {!valid && <Text accessibilityRole="alert" style={[styles.small, { color: theme.text }]}>{t('filter.badRange')}</Text>}
          <Button label={t('filter.apply')} onPress={() => valid && state.setPrice(min.trim(), max.trim())} />
          <Button secondary label={t('filter.reset')} onPress={state.reset} />
        </GlassSurface>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.sm },
  panel: { padding: spacing.sm, gap: spacing.sm },
  range: { flexDirection: 'row', gap: spacing.sm },
  input: { flex: 1, minHeight: 44, borderWidth: 1, borderRadius: radius.control, paddingHorizontal: spacing.sm, fontSize: type.body },
  small: { fontSize: type.caption },
});
