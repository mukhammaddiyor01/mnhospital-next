import { StyleSheet, Text } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Body } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { Loading, PrivatePage } from './PrivatePage';
import { fetchPayments } from './recordsApi';
import { usePrivate } from './usePrivate';

function Payments() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { data, failed, reload } = usePrivate(fetchPayments, 'payments');
  return (
    <>
      <Loading pending={!data} failed={failed} onRetry={reload} />
      {data?.length === 0 && <Body muted>{t('common.empty')}</Body>}
      {data?.map((payment) => (
        <GlassSurface key={payment.id} style={styles.card}>
          {/* The amount is the server's; nothing is computed here. */}
          <Text style={[styles.heading, { color: theme.navy }]}>
            {payment.amount === null ? '—' : payment.amount.toLocaleString(locale)} {payment.currency}
          </Text>
          <Body>{payment.provider} · {payment.status}</Body>
          {payment.createdAt && <Body muted>{new Date(payment.createdAt).toLocaleString(locale)}</Body>}
        </GlassSurface>
      ))}
    </>
  );
}

export function PaymentsScreen() {
  const { t } = useMobileLocalization();
  return <PrivatePage title={t('records.payments')}><Payments /></PrivatePage>;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.xs },
  heading: { fontSize: type.heading, fontWeight: '700' },
});
