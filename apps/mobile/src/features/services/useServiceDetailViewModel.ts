import { useState } from 'react';
import { useCatalogItem, useRelatedServices } from '../catalog/useCatalog';

export function useServiceDetailViewModel(id: string) {
  const state = useCatalogItem('services', id);
  const related = useRelatedServices(id);
  const [tab, setTab] = useState('overview');
  return { ...state, related, tab, setTab };
}
