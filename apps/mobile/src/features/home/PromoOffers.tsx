import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Badge, Body } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { fetchPromoOffers } from '../catalog/catalogApi';
import type { PromoOffer } from '../catalog/catalogModel';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

// Like the website, the block is absent when there is nothing to offer or the request fails.
export function PromoOffers() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const [offers, setOffers] = useState<PromoOffer[]>([]);
  useEffect(() => {
    const abort = new AbortController();
    fetchPromoOffers(abort.signal)
      .then((result) => { if (!abort.signal.aborted) setOffers(result); })
      .catch(() => {});
    return () => abort.abort();
  }, []);
  const money = (value: number, currency: string) => `${value.toLocaleString(locale)} ${currency}`;
  return (
    <>
      {offers.filter((offer) => !offer.expiresAt || Date.parse(offer.expiresAt) > Date.now()).map((offer) => (
        <GlassSurface key={offer.id} style={styles.card}>
          <Badge>{t('promo.title')}</Badge>
          <Text style={[styles.value, { color: theme.navy }]}>
            {offer.type === 'PERCENT' ? `${offer.value}%` : money(offer.value, offer.currency)} {t('offers.off')}
          </Text>
          <Body>{t('checkout.code')}:</Body>
          <Text selectable style={[styles.code, { color: theme.primary, borderColor: theme.primary }]}>{offer.code}</Text>
          <Body muted>{t('promo.help')}</Body>
          {offer.minSubtotal > 0 && <Body muted>{t('promo.minimum')}: {money(offer.minSubtotal, offer.currency)}</Body>}
          {offer.selectedServicesOnly && <Body muted>{t('promo.selectedOnly')}</Body>}
          {offer.expiresAt && <Body muted>{t('promo.until')}: {new Date(offer.expiresAt).toLocaleDateString(locale)}</Body>}
        </GlassSurface>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  value: { fontSize: type.title, fontWeight: '700' },
  code: { fontSize: type.heading, fontWeight: '700', borderWidth: 1, borderStyle: 'dashed', padding: spacing.sm, textAlign: 'center' },
});
