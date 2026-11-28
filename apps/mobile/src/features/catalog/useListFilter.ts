import { router, useLocalSearchParams } from 'expo-router';

// Route params are the single source of filter state, so Home and deep links can set them.
export function useListFilter() {
  const params = useLocalSearchParams();
  const read = (value: unknown) => (typeof value === 'string' ? value : '');
  const text = read(params.q);
  const category = read(params.category);
  const discountedOnly = params.discounted === '1';
  return {
    text,
    category,
    discountedOnly,
    filter: { text, category, discountedOnly },
    key: JSON.stringify([text, category, discountedOnly]),
    setText: (q: string) => router.setParams({ q }),
    setCategory: (value: string) => router.setParams({ category: value }),
    toggleDiscounted: () => router.setParams({ discounted: discountedOnly ? '' : '1' }),
  };
}
