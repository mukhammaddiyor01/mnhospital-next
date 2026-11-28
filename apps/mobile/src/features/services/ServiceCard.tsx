import { router } from 'expo-router';
import { Card, CardText, Photo, TileCard } from '../../ui/components';
import { formatPrice, type Service } from '../catalog/catalogModel';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

// The list price and discount are shown as returned; the server computes the amount to pay.
function useServiceSummary(service: Service) {
  const { t, label } = useMobileLocalization();
  const price = service.price === null ? null : formatPrice(service.price);
  const discount = service.discountPercent > 0 ? `−${service.discountPercent}%` : null;
  return {
    type: label(service.type),
    price: [price, discount].filter(Boolean).join(' · '),
    duration: service.duration && `${service.duration} ${t('common.minutes')}`,
  };
}

export function ServiceTile({ service }: { service: Service }) {
  const summary = useServiceSummary(service);
  return (
    <TileCard
      eyebrow={summary.type}
      footnote={summary.price}
      onPress={() => router.push(`/service/${service.id}`)}
      title={service.title}
      uri={service.image}
    />
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const summary = useServiceSummary(service);
  return (
    <Card onPress={() => router.push(`/service/${service.id}`)}>
      <Photo uri={service.image} name={service.title} variant="thumb" />
      <CardText
        badge={summary.type}
        title={service.title}
        lines={[[summary.price, summary.duration].filter(Boolean).join(' · ')]}
      />
    </Card>
  );
}
