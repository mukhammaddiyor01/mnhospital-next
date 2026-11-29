import { StyleSheet, Text } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Button } from '../../ui/components';
import { openWebsite } from '../../ui/Footer';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import type { Order } from './bookingModel';

export function OrderCard({ order }: { order: Order }) {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const body = [styles.body, { color: theme.text }];
  return (
    <GlassSurface style={styles.card}>
      <Text style={[styles.heading, { color: theme.navy }]}>{order.serviceName}</Text>
      <Text style={body}>{new Date(order.startsAt).toLocaleString(locale, { timeZone: 'Asia/Seoul' })}</Text>
      {/* The total is the server's amount. */}
      <Text style={body}>{t('booking.total')}: {order.total.toLocaleString(locale)} {order.currency}</Text>
      <Text style={[styles.small, { color: theme.muted }]}>{order.status} · {order.code}</Text>
      {order.status === 'PENDING' && (
        <Button secondary hint={t('services.bookHint')} label={t('booking.pay')} onPress={() => openWebsite(`/booking/${order.id}/payment`)} />
      )}
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body },
  small: { fontSize: type.caption },
});
