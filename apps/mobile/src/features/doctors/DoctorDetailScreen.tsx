import { useLocalSearchParams } from 'expo-router';
import { Badge, Body, DetailPage, Photo, SectionHeader, StateView, Title } from '../../ui/components';
import { useCatalogItem, useCatalogList } from '../catalog/useCatalog';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { ServiceCard } from '../services/ServiceCard';

export function DoctorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { item, error, retry } = useCatalogItem('doctors', id);
  const services = useCatalogList('services', { doctorId: id });
  const { t, label } = useMobileLocalization();

  if (!item) {
    return <DetailPage title={t('detail.doctor')}><StateView loading={!error} error={error} onRetry={retry} /></DetailPage>;
  }

  return (
    <DetailPage title={t('detail.doctor')}>
      <Photo uri={item.image} name={item.name} variant="hero" />
      {item.specialty && <Badge>{label(item.specialty)}</Badge>}
      <Title>{item.name}</Title>
      {item.experience !== null && <Body>{t('doctors.experience')}: {item.experience}</Body>}
      {item.address && <Body>{t('doctors.address')}: {item.address}</Body>}
      {item.description && <Body muted>{item.description}</Body>}
      {services.items.length > 0 && <SectionHeader title={t('doctors.services')} />}
      {services.items.map((service) => <ServiceCard key={service.id} service={service} />)}
      <StateView loading={services.loading} error={services.error} onRetry={services.retry} />
    </DetailPage>
  );
}
