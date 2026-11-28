import { router } from 'expo-router';
import { topDiscount } from '../catalog/catalogModel';
import { useCatalogList } from '../catalog/useCatalog';

const PREVIEW_SIZE = 4;

export function useHomeViewModel() {
  const services = useCatalogList('services');
  const discounted = useCatalogList('services', { discountedOnly: true });
  const doctors = useCatalogList('doctors');

  const openServices = (params: { q?: string; category?: string }) =>
    router.navigate({ pathname: '/services', params: { q: '', category: '', discounted: '', ...params } });

  return {
    services: services.items.slice(0, PREVIEW_SIZE),
    offer: topDiscount(discounted.items),
    doctors: doctors.items.slice(0, PREVIEW_SIZE),
    loading: services.loading || doctors.loading,
    error: services.error ?? doctors.error,
    retry: () => {
      if (services.error) services.retry();
      if (doctors.error) doctors.retry();
    },
    openServices,
  };
}
