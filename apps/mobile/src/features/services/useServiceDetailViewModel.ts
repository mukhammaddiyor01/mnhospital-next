import { useState } from 'react';
import { Linking } from 'react-native';
import { websiteUrl } from '../catalog/catalogApi';
import { useCatalogItem, useRelatedServices } from '../catalog/useCatalog';

export function useServiceDetailViewModel(id: string) {
  const state = useCatalogItem('services', id);
  const related = useRelatedServices(id);
  const [tab, setTab] = useState('overview');
  const website = state.item ? websiteUrl(`/service/${state.item.id}`) : null;
  return {
    ...state,
    related,
    tab,
    setTab,
    openWebsite: website ? () => { Linking.openURL(website).catch(() => {}); } : null,
  };
}
