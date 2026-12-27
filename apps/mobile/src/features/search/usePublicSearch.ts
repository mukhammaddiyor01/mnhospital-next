import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { normalizePublicSearch } from '../catalog/catalogModel';
import type { CatalogKind } from '../catalog/catalogApi';

export function usePublicSearch() {
  const params = useLocalSearchParams();
  const [kind, setKind] = useState<CatalogKind>('services');
  const query = normalizePublicSearch(params.q);

  return {
    query,
    kind,
    setKind,
    setQuery: (value: string) => router.setParams({ q: normalizePublicSearch(value) }),
  };
}
