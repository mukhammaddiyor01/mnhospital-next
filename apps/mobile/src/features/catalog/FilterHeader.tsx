import { StyleSheet, View } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { Chips, IconButton, SearchBar } from '../../ui/components';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { PriceSort } from './PriceSort';
import { useCategoryOptions } from './useCategoryOptions';
import type { useListFilter } from './useListFilter';

export function FilterHeader({ kind, state, placeholder }: {
  kind: 'services' | 'doctors' | 'articles';
  state: ReturnType<typeof useListFilter>;
  placeholder: string;
}) {
  const { t } = useMobileLocalization();
  const options = useCategoryOptions(kind, state.category);
  return (
    <View style={styles.header}>
      <View style={styles.row}>
        <SearchBar value={state.text} placeholder={placeholder} onSubmit={state.setText} />
        {kind === 'services' && (
          <IconButton
            active={state.discountedOnly}
            icon="pricetag-outline"
            label={t('filter.discounted')}
            onPress={state.toggleDiscounted}
          />
        )}
      </View>
      <Chips options={options} selected={state.category} onSelect={state.setCategory} />
      {kind === 'services' && <PriceSort state={state} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: spacing.sm, gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
});
