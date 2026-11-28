import { useCatalogList } from '../catalog/useCatalog';

const CARDS = 5;
const OFFERS = 3;

// Same ordering as the website home page.
export function useHomeViewModel() {
  const services = useCatalogList('services', { sort: 'serviceViews' });
  const doctors = useCatalogList('doctors', { sort: 'POINTS' });
  const articles = useCatalogList('articles', { sort: 'createdAt' });
  const discounted = useCatalogList('services', { discountedOnly: true });
  const section = <T>(list: { items: T[]; total: number; loading: boolean; error: 'configuration' | 'unavailable' | null; retry: () => void }, size: number) => ({
    items: list.items.slice(0, size),
    // A dash until the server answers: counts are never guessed.
    total: list.error || (list.loading && !list.items.length) ? '—' : String(list.total),
    loading: list.loading,
    error: list.error,
    retry: list.retry,
  });
  return {
    services: section(services, CARDS),
    doctors: section(doctors, CARDS),
    articles: section(articles, CARDS),
    offers: section(discounted, OFFERS),
  };
}
