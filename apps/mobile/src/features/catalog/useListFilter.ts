import { router, useLocalSearchParams } from 'expo-router';

// Route params are the single source of filter state, so Home and deep links can set them.
export function useListFilter() {
  const params = useLocalSearchParams();
  const read = (value: unknown) => (typeof value === 'string' ? value : '');
  const text = read(params.q);
  const category = read(params.category);
  const discountedOnly = params.discounted === '1';
  const order = read(params.order);
  const min = read(params.min);
  const max = read(params.max);
  return {
    text,
    category,
    discountedOnly,
    order,
    min,
    max,
    filter: { text, category, discountedOnly, order: order || 'recommended', minPrice: min, maxPrice: max },
    key: JSON.stringify([text, category, discountedOnly, order, min, max]),
    setOrder: (value: string) => router.setParams({ order: value }),
    setPrice: (from: string, to: string) => router.setParams({ min: from, max: to }),
    reset: () => router.setParams({ q: '', category: '', discounted: '', order: '', min: '', max: '' }),
    setText: (q: string) => router.setParams({ q }),
    setCategory: (value: string) => router.setParams({ category: value }),
    toggleDiscounted: () => router.setParams({ discounted: discountedOnly ? '' : '1' }),
  };
}
